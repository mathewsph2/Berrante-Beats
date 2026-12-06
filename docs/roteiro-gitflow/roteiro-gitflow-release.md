# Roteiro GitFlow: Release

Uma **release** é a preparação e a liberação de uma versão. Ela **sai da `develop`** quando a `develop` tem tudo o que vai na versão, **vai para a `main`** por Pull Request revisado, ganha uma **tag de versão** e depois é levada de volta para a `develop`.

No GitFlow, a `main` **só recebe merge de `release/*` ou `hotfix/*`, com tag de versão**. Um PR direto `develop → main` não segue o fluxo.

```
main    ──●──────────────────────●(merge + tag v<versão>)
                                / \
          release/<versão> ──●──●   \
          /  (só ajustes finais)     ↓
develop ──●──●───────────────────────●(merge main → develop)
```

Troque os marcadores pelos valores reais:

| Marcador | Exemplo de valor |
|---|---|
| `<versão>` | número da versão, como `1.1.0` |
| `<nº>` | número da issue da release |
| `<arquivo>` | caminho de cada arquivo alterado |

---

## 0. Antes de começar

- A `develop` precisa ter **tudo o que vai na versão**, e nada que não vai. Todas as features da versão devem estar mergeadas e a pipeline da `develop`, aprovada.
- **Escolha o número da versão** (versionamento semântico, MAJOR.MINOR.PATCH):

| Mudança desde a última versão | Exemplo |
|---|---|
| Só correções | 1.0.0 → **1.0.1** |
| Funcionalidade nova, sem quebrar o que existe | 1.0.0 → **1.1.0** |
| Mudança que quebra compatibilidade | 1.0.0 → **2.0.0** |

Para ver as tags que já existem:

```powershell
git fetch origin --tags
```
Baixa as tags do GitHub.

```powershell
git tag
```
Lista as tags.

---

## 1. Issue da release

No repositório: **Issues → New issue**.

**Título:** `Release <versão>`

**Descrição (modelo):**

```markdown
## Objetivo
Liberar a versão <versão> com o que está na develop.

## Conteúdo da versão
- <funcionalidade ou correção> (#<nº>)
- <funcionalidade ou correção> (#<nº>)

## Tarefas
- [ ] Criar release/<versão> a partir da develop
- [ ] Atualizar o número da versão no projeto e a documentação
- [ ] PR release/<versão> → main revisado, com pipeline aprovada
- [ ] Tag v<versão> na main
- [ ] PR main → develop
```

**Barra da direita:** **Assignees** = você; **Labels** = `release` (se não existir, crie em **Issues → Labels**); **Projects** = o quadro; **Milestone** = a versão.

Clique em **Submit new issue**, **anote o número** e mova o card para **Em andamento**.

---

## 2. Branch de release saindo da `develop`

```powershell
git switch develop
```
```powershell
git pull origin develop
```
Garante que a release parte da `develop` mais recente.

```powershell
git switch -c release/<versão>
```
Cria a branch da release e muda para ela.

---

## 3. Preparar a versão

Na release só entram **ajustes finais**: o número da versão, a documentação (por exemplo, o changelog ou o README) e pequenas correções encontradas no teste da versão. **Nada de funcionalidade nova.**

Onde fica o número da versão depende do projeto:

| Tipo de projeto | Arquivo e campo |
|---|---|
| Java com Maven | `pom.xml`, tag `<version>` |
| Java com Gradle | `build.gradle`, campo `version` |
| JavaScript / Node | `package.json`, campo `"version"` |
| Python | `pyproject.toml`, campo `version` |

Depois de editar:

```powershell
git status --short
```
```powershell
git add <arquivo da versão> <outros arquivos>
```
```powershell
git commit -m "build: atualiza a versão para <versão> refs #<nº>"
```
```powershell
git push -u origin release/<versão>
```

---

## 4. Pipeline (se o projeto tiver)

Branches `release/*` normalmente não disparam a pipeline. Se ela roda num **fork** a cada push na `main`, a validação final acontece quando a `main` do fork recebe a release:

```powershell
git push fork release/<versão>:main
```
Envia a release para a `main` do fork. Se a pipeline publica em produção a partir da `main`, esse push **publica** a versão no ambiente do fork.

Copie o link da execução aprovada para a descrição do PR.

---

## 5. Pull Request `release/<versão> → main`

1. **Pull requests → New pull request** (ou **Compare & pull request**).
2. **base:** `main` ← **compare:** `release/<versão>`
3. **Título:** `Release <versão>`
4. **Descrição (modelo):**

```markdown
## Versão <versão>
- <funcionalidade ou correção> (#<nº>)
- <funcionalidade ou correção> (#<nº>)
- Número da versão atualizado

## Validação
- Testado na develop / homologação: <link da execução>
- Pipeline aprovada na main do fork: <link da execução>
- [ ] Depois do merge: tag v<versão> e PR main → develop

Closes #<nº>
```

5. **Barra da direita:** **Reviewers** = a outra pessoa; **Assignees**, **Labels**, **Projects** e **Milestone** = os mesmos da issue.
6. Clique em **Create pull request**, avise o revisor e mova o card para **Em revisão**.
7. **Espere a aprovação.** Depois: **Merge pull request → Confirm merge**.
8. **Não apague a branch ainda.** Ela é apagada na limpeza (passo 8).

Como a base é a `main`, o `Closes #<nº>` fecha a issue sozinho no merge.

---

## 6. Tag de versão na `main`

```powershell
git switch main
```
```powershell
git pull origin main
```
Baixa o merge da release.

```powershell
git tag -a v<versão> -m "Versão <versão>"
```
Cria uma tag anotada no commit atual da `main`.

```powershell
git push origin v<versão>
```
Envia a tag para o GitHub.

**Tag de entrega:** se o professor pedir uma tag com nome específico (por exemplo, a tag da etapa), crie e envie do mesmo jeito, no mesmo commit:

```powershell
git tag -a <nome-da-tag> -m "<descrição da entrega>"
```
```powershell
git push origin <nome-da-tag>
```

**Opcional:** no GitHub, **Releases → Draft a new release**, escolha a tag `v<versão>` e clique em **Generate release notes**. O GitHub lista os PRs que entraram na versão.

---

## 7. Pull Request `main → develop`

Leva para a `develop` os ajustes feitos na release (número da versão, documentação, correções).

1. **Pull requests → New pull request**.
2. **base:** `develop` ← **compare:** `main`. Confira se aparece **Able to merge**.
3. **Título:** `Sincroniza develop com a release <versão>`
4. **Descrição:** `Leva os ajustes da release <versão> da main para a develop.`
5. Peça revisão, depois **Merge pull request → Confirm merge**.
6. ⚠️ **Não apague a branch `main`** se o GitHub oferecer.

---

## 8. Limpeza e conferência

Apague a branch `release/<versão>` no GitHub, em **Branches** ou na página do PR. Depois, no terminal:

```powershell
git switch develop
```
```powershell
git pull origin develop
```
```powershell
git branch -d release/<versão>
```

Para conferir que não falta nada da `main` na `develop` (sem saída = ok):

```powershell
git fetch origin
```
```powershell
git log --oneline origin/develop..origin/main
```

Para conferir que a tag está no commit certo:

```powershell
git log --oneline --decorate -3 origin/main
```
Mostra os últimos commits da `main` com as tags ao lado.

Por fim, confira que a issue fechou e que o card está em **Concluído**.

---

## Checklist da release

- [ ] `develop` com tudo o que vai na versão e pipeline aprovada
- [ ] Número da versão escolhido (versionamento semântico)
- [ ] Issue criada com label `release`, card em Em andamento
- [ ] Branch `release/<versão>` criada a partir da `develop` atualizada
- [ ] Só ajustes finais na release (versão, documentação, pequenas correções)
- [ ] Commit com `refs #<nº>` e push
- [ ] Pipeline aprovada na `main` do fork (se houver) e link anotado
- [ ] PR com **base `main`**, revisado, com o link da pipeline, card em Em revisão
- [ ] Merge, issue fechada sozinha, card em Concluído
- [ ] Tag `v<versão>` (e a tag de entrega, se pedida) criada na `main` e enviada
- [ ] PR **base `develop` ← compare `main`** mergeado
- [ ] Branch `release/*` apagada no GitHub e no computador

---

## Resumo: feature, hotfix e release

| | Feature | Hotfix | Release |
|---|---|---|---|
| Sai de | `develop` | `main` | `develop` |
| PR para | `develop` | `main` | `main` |
| Depois do merge | fechar a issue à mão | tag + PR `main → develop` | tag + PR `main → develop` |
| Tag de versão | não | sim, soma no último número | sim, conforme a mudança |
| `Closes` fecha sozinho? | não | sim | sim |
| Label | o tipo da mudança | `bug` | `release` |
| Nome da branch | `feature/<nº>-<descricao>` | `hotfix/<nº>-<descricao>` | `release/<versão>` |

## Comandos que valem em qualquer fluxo

| Comando | Para que serve |
|---|---|
| `git status --short` | Ver o que mudou antes do commit |
| `git diff` | Ver linha a linha o que mudou (sair com `q`) |
| `git log --oneline -10` | Ver os últimos 10 commits |
| `git branch` | Ver as branches locais e em qual você está (`*`) |
| `git switch <branch>` | Mudar de branch |
| `git fetch origin` | Baixar as novidades do GitHub sem mexer nos seus arquivos |
| `git pull origin <branch>` | Baixar e integrar as novidades na branch atual |
| `git merge <branch> --no-edit` | Trazer outra branch para a atual, sem abrir o editor |
| `git restore <arquivo>` | Descartar alterações locais de um arquivo |
| `git --no-pager log` | Ver o histórico sem a tela do pager (se cair nela, saia com `q`) |
