# Roteiro GitFlow: Hotfix

Um **hotfix** é a correção de um defeito que **já está na `main`** (produção) e não pode esperar a próxima release. Ele **sai da `main`**, para não levar junto o que ainda está só na `develop`. Depois volta para a `main`, ganha uma **tag de versão** e é levado também para a `develop`.

```
main    ──●(defeito)────────────────●(merge + tag v<versão>)
            \                      / \
             hotfix/<nº>-<descricao>  \
                                       ↓
develop ──●──●(mudanças ainda não lançadas)──●(merge main → develop)
```

Troque os marcadores pelos valores reais:

| Marcador | Exemplo de valor |
|---|---|
| `<nº>` | número da issue do defeito, como `57` |
| `<descricao>` | sintoma em poucas palavras, como `login-erro-500` |
| `<versão>` | versão atual com o último número somado, como `1.0.0 → 1.0.1` |
| `<arquivo>` | caminho de cada arquivo alterado |

---

## 1. Issue do defeito

No repositório: **Issues → New issue**.

**Título:** o **sintoma**, como o usuário percebe.

**Descrição (modelo):**

```markdown
## Problema
<O que acontece de errado, com a mensagem de erro exata.>

## Como reproduzir
1. <passo>
2. <passo>
3. <resultado obtido>

## Resultado esperado
<O que deveria acontecer.>

## Correção esperada
<Onde está a causa, se já se sabe. Correção direto na main (hotfix) e depois levada para a develop.>
```

Uma boa issue de defeito tem três partes: o problema, como reproduzir e o resultado esperado.

**Barra da direita:** **Assignees** = você; **Labels** = `bug`; **Projects** = o quadro; **Milestone** = a versão atual.

Clique em **Submit new issue**, **anote o número** e mova o card para **Em andamento**.

---

## 2. Branch saindo da `main`

```powershell
git switch main
```
Muda para a `main`, que é a versão em produção, onde o defeito está.

```powershell
git pull origin main
```
Obrigatório: a `main` local pode estar atrasada em relação ao GitHub.

```powershell
git switch -c hotfix/<nº>-<descricao>
```
Cria a branch do hotfix a partir da `main` e muda para ela.

Se o `git switch main` recusar por haver arquivos alterados, rode `git status --short` e resolva antes (commit em outra branch ou `git stash`).

---

## 3. Reproduzir, corrigir e testar

1. **Reproduza** o defeito antes de mexer no código, seguindo os passos da issue. Sem isso, não dá para provar que a correção funcionou.
2. **Escreva ou ajuste um teste** que falhe por causa do defeito, se o projeto tiver testes automatizados.
3. **Corrija** com a menor mudança possível. Hotfix não é lugar para refatorar.
4. **Teste de novo:** o teste novo passa, os antigos continuam passando e o passo a passo da issue não mostra mais o erro.
5. Desfaça qualquer dado ou configuração alterada só para reproduzir:

```powershell
git restore <arquivo>
```
Volta o arquivo ao estado do último commit, descartando a alteração local.

---

## 4. Commit e push

```powershell
git status --short
```
Deve aparecer apenas o que faz parte da correção.

```powershell
git add <arquivo1> <arquivo2>
```
```powershell
git commit -m "fix(<area>): <o que foi corrigido> refs #<nº>"
```
```powershell
git push -u origin hotfix/<nº>-<descricao>
```

Um ajuste depois do push vira **outro commit** na mesma branch, seguido de `git push`. O PR se atualiza sozinho. Não reescreva commits já enviados.

---

## 5. Pipeline (se o projeto tiver)

Branches `hotfix/*` normalmente não disparam a pipeline. Se ela roda num **fork** a cada push na `main`, o teste completo acontece quando a `main` do fork recebe o hotfix:

```powershell
git push fork hotfix/<nº>-<descricao>:main
```
Envia a branch para a `main` do fork. Lembre que, se a pipeline publica em produção a partir da `main`, esse push **publica** a correção no ambiente do fork.

Copie o link da execução aprovada para a descrição do PR.

---

## 6. Pull Request para a `main`

1. **Pull requests → New pull request** (ou **Compare & pull request**).
2. **base:** `main` ⚠️ (não `develop`) ← **compare:** `hotfix/<nº>-<descricao>`
3. **Título:** `fix(<area>): <resumo> (#<nº>)`
4. **Descrição (modelo):**

```markdown
## Problema
<Sintoma e causa.>

## Correção
- `<arquivo>`: <o que mudou>

## Como testar
1. <passo que antes mostrava o erro>
2. <resultado agora>

## Validação
- <testes executados e resultado>
- Pipeline aprovada: <link da execução>
- [ ] Depois do merge: tag de versão e PR `main → develop`

Closes #<nº>
```

5. **Barra da direita:** **Reviewers** = a outra pessoa; **Assignees** = você; **Labels** = `bug`; **Projects** e **Milestone** = os da issue.
6. Clique em **Create pull request**, avise o revisor e mova o card para **Em revisão**.
7. Depois da aprovação: **Merge pull request → Confirm merge → Delete branch**.
8. Confira que a issue **fechou sozinha** (o `Closes` funciona porque a base é a `main`) e que o card foi para **Concluído**.

---

## 7. Tag de versão na `main`

A `main` só recebe merge com tag de versão. Um hotfix soma 1 ao último número (`1.0.0 → 1.0.1`).

```powershell
git switch main
```
```powershell
git pull origin main
```
Baixa o merge do hotfix.

```powershell
git tag -a v<versão> -m "Versão <versão>: <resumo da correção>"
```
Cria uma tag **anotada** (com autor, data e mensagem) no commit atual da `main`.

```powershell
git push origin v<versão>
```
Envia a tag. Tags não sobem com o `git push` comum.

---

## 8. Levar o hotfix para a `develop`

Sem este passo, a `develop` continua com o defeito, e ele volta para a `main` na próxima release.

1. **Pull requests → New pull request**.
2. **base:** `develop` ← **compare:** `main`. Confira se aparece **Able to merge**.
3. **Título:** `Sincroniza develop com o hotfix #<nº>`
4. **Descrição:** `Leva a correção do hotfix #<nº> (v<versão>) da main para a develop.`
5. Peça revisão, depois **Merge pull request → Confirm merge**.
6. ⚠️ **Não apague a branch `main`** se o GitHub oferecer.

Se o GitHub acusar conflito, use **Resolve conflicts** e mantenha a correção do hotfix junto com o que a `develop` já tinha.

---

## 9. Limpeza e conferência

```powershell
git switch main
```
```powershell
git pull origin main
```
```powershell
git switch develop
```
```powershell
git pull origin develop
```
```powershell
git branch -d hotfix/<nº>-<descricao>
```

Para conferir que não falta nada da `main` na `develop` (sem saída = ok):

```powershell
git fetch origin
```
```powershell
git log --oneline origin/develop..origin/main
```
Lista os commits que estão na `main` e não estão na `develop`.

---

## Checklist do hotfix

- [ ] Issue com label `bug`: problema, como reproduzir e resultado esperado; card em Em andamento
- [ ] Branch `hotfix/<nº>-<descricao>` criada a partir da `main` atualizada
- [ ] Defeito reproduzido antes da correção
- [ ] Correção mínima, com teste, e testes antigos passando
- [ ] Alterações feitas só para reproduzir desfeitas antes do commit
- [ ] Commit com `refs #<nº>` e push
- [ ] Pipeline aprovada (se houver) e link anotado
- [ ] PR com **base `main`**, revisado e mergeado, branch apagada no GitHub
- [ ] Issue fechada sozinha, card em Concluído
- [ ] Tag `v<versão>` criada e enviada
- [ ] PR **base `develop` ← compare `main`** mergeado
- [ ] `main` e `develop` locais atualizadas e branch local apagada
