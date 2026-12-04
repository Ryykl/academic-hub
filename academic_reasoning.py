"""Deterministic relational functional-dependency analysis for Academic Hub.
No LLM is used for closure, candidate-key discovery, or 2NF/3NF synthesis.
"""
from __future__ import annotations
from itertools import combinations
import re

class AnalysisError(ValueError):
    pass

def _norm_fds(attributes, fds):
    attrs=set(attributes); result=[]
    for fd in fds:
        lhs=fd.get('determinant', fd.get('lhs', []))
        rhs=fd.get('dependent', fd.get('rhs', []))
        if isinstance(lhs,str): lhs=[x.strip() for x in lhs.split(',') if x.strip()]
        if isinstance(rhs,str): rhs=[x.strip() for x in rhs.split(',') if x.strip()]
        lhs=tuple(dict.fromkeys(str(x).strip() for x in lhs if str(x).strip()))
        for a in lhs:
            if a not in attrs: raise AnalysisError(f'Atribut determinant tidak dikenal: {a}')
        for b in rhs:
            if b not in attrs: raise AnalysisError(f'Atribut dependent tidak dikenal: {b}')
            if b not in lhs: result.append((lhs,b))
    if not result: raise AnalysisError('Minimal satu functional dependency non-trivial diperlukan.')
    return result

def closure(seed, fds):
    result=set(seed); changed=True
    while changed:
        changed=False
        for lhs,rhs in fds:
            if set(lhs).issubset(result) and rhs not in result:
                result.add(rhs); changed=True
    return result

def _candidate_keys(attrs, fds):
    attrs=tuple(attrs); keys=[]
    # A candidate key must contain every attribute that never appears on any RHS.
    rhs={b for _,b in fds}
    mandatory=set(attrs)-rhs
    ordered=list(attrs)
    for size in range(1,len(attrs)+1):
        for combo in combinations(ordered,size):
            c=set(combo)
            if not mandatory.issubset(c): continue
            if any(set(k).issubset(c) for k in keys): continue
            if closure(c,fds)==set(attrs): keys.append(combo)
    return keys

def _minimal_cover(attrs, fds):
    work=[(list(lhs),rhs) for lhs,rhs in fds]
    # Remove extraneous attributes from determinants.
    changed=True
    while changed:
        changed=False
        for i,(lhs,rhs) in enumerate(list(work)):
            for a in list(lhs):
                reduced=[x for x in lhs if x!=a]
                current=[(tuple(l),r) for l,r in work]
                if rhs in closure(reduced,current):
                    work[i]=(reduced,rhs); changed=True
    # Remove redundant dependencies.
    i=0
    while i<len(work):
        lhs,rhs=work[i]
        others=[(tuple(l),r) for j,(l,r) in enumerate(work) if j!=i]
        if rhs in closure(lhs,others): work.pop(i)
        else: i+=1
    return [(tuple(lhs),rhs) for lhs,rhs in work]

def analyze(attributes, fds):
    attrs=list(dict.fromkeys(str(a).strip() for a in attributes if str(a).strip()))
    if len(attrs)<2 or len(attrs)>12: raise AnalysisError('Jumlah atribut harus 2–12 untuk analisis ini.')
    if len(attrs)!=len(set(attrs)): raise AnalysisError('Nama atribut tidak boleh duplikat.')
    deps=_norm_fds(attrs,fds)
    keys=_candidate_keys(attrs,deps)
    if not keys: raise AnalysisError('Candidate key tidak ditemukan. Periksa functional dependency.')
    prime=set(a for k in keys for a in k)
    closures={a:sorted(closure([a],deps),key=attrs.index) for a in attrs}
    key_closures=[{'key':list(k),'closure':sorted(closure(k,deps),key=attrs.index)} for k in keys]
    partial=[]
    for key in keys:
        kset=set(key)
        for lhs,rhs in deps:
            lset=set(lhs)
            if lset and lset < kset and rhs not in prime:
                item={'key':list(key),'determinant':list(lhs),'dependent':rhs}
                if item not in partial: partial.append(item)
    # 2NF decomposition based on proper subsets of candidate keys and their closures.
    rels2=[]
    if partial:
        for key in keys:
            kset=set(key)
            for size in range(1,len(key)):
                for sub in combinations(key,size):
                    c=closure(sub,deps)
                    nonprime=(c-prime) | set(sub)
                    if len(nonprime)>len(sub):
                        rel=set(nonprime)
                        rels2.append(rel)
        covered=set().union(*rels2) if rels2 else set()
        residual=set(attrs)-covered
        # Include at least one full candidate key in the residual relation.
        for key in keys:
            residual.update(key)
        if residual: rels2.append(residual)
        rels2=_dedupe_relations(rels2,attrs)
    else:
        rels2=[set(attrs)]
    # Transitive chains X -> Y -> Z, where Y is not a superkey and Z is non-prime.
    transitive=[]
    for lhs1,y in deps:
        for lhs2,z in deps:
            if lhs2==(y,) and z not in prime and not set(lhs1).issuperset({z}):
                if closure(lhs1,deps)==set(attrs):
                    continue
                chain={'determinant':list(lhs1),'intermediate':y,'dependent':z}
                if chain not in transitive: transitive.append(chain)
    # 3NF synthesis from a minimal cover.
    cover=_minimal_cover(attrs,deps)
    grouped={}
    for lhs,rhs in cover:
        grouped.setdefault(tuple(lhs),set(lhs)).add(rhs)
    rels3=[set(v) for v in grouped.values()]
    rels3=_dedupe_relations(rels3,attrs)
    if not any(any(set(k).issubset(r) for k in keys) for r in rels3):
        rels3.append(set(keys[0]))
    rels3=_dedupe_relations(rels3,attrs)
    def rel_payload(rel):
        ordered=[a for a in attrs if a in rel]
        local_keys=[]
        for size in range(1,len(ordered)+1):
            for combo in combinations(ordered,size):
                if any(set(k).issubset(combo) for k in local_keys): continue
                if (closure(combo,deps) & rel)==rel: local_keys.append(combo)
        return {'attributes':ordered,'candidateKeys':[list(k) for k in local_keys], 'primaryKey':list(local_keys[0]) if local_keys else []}
    def add_foreign_keys(payloads):
        for item in payloads:
            item['foreignKeys']=[]
            own=set(item['attributes'])
            for target in payloads:
                if target is item: continue
                pk=target.get('primaryKey',[])
                if pk and set(pk).issubset(own):
                    item['foreignKeys'].append({'attributes':pk,'references':target['attributes']})
        return payloads
    decomposition_2nf=[rel_payload(r) for r in rels2]
    decomposition_3nf=[rel_payload(r) for r in rels3]
    decomposition_2nf=add_foreign_keys(decomposition_2nf)
    decomposition_3nf=add_foreign_keys(decomposition_3nf)
    return {
        'attributes':attrs,
        'functionalDependencies':[{'determinant':list(l),'dependent':r} for l,r in deps],
        'singleAttributeClosures':closures,
        'candidateKeys':[list(k) for k in keys],
        'primeAttributes':[a for a in attrs if a in prime],
        'partialDependencies':partial,
        'is2NF':not bool(partial),
        'decomposition2NF':decomposition_2nf,
        'transitiveDependencies':transitive,
        'is3NF':not bool(partial or transitive),
        'minimalCover':[{'determinant':list(l),'dependent':r} for l,r in cover],
        'decomposition3NF':decomposition_3nf,
        'assumptions':['Analisis mengasumsikan relasi sudah memenuhi 1NF (nilai atribut atomik).','Deteksi ketergantungan hanya valid terhadap functional dependency yang dimasukkan.','Hasil dekomposisi adalah sintesis 3NF berbasis minimal cover; tinjau kembali aturan bisnis sebelum dipakai pada database produksi.']
    }

def _dedupe_relations(relations, attrs):
    unique=[]
    for r in relations:
        if r and not any(r==x for x in unique): unique.append(set(r))
    # Remove strict subsets, retaining larger synthesized relations.
    keep=[]
    for r in unique:
        if any(r < other for other in unique): continue
        keep.append(r)
    return sorted(keep,key=lambda r:(min(attrs.index(a) for a in r),len(r),[attrs.index(a) for a in attrs if a in r]))
