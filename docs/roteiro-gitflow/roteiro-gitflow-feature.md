# Roteiro GitFlow: Feature

Uma **feature** é uma mudança planejada (funcionalidade, correção não urgente, teste, documentação), ligada a uma issue. Ela **sai da `develop` e volta para a `develop`** por Pull Request revisado. Só chega à `main` depois, dentro de uma release.

```
develop ──●───────────────────●  (merge do PR)
           \                 /
            feature/<nº>-<descricao>
```

Troque os marcadores pelos valores reais:

| Marcador | Exemplo de valor |
|---|---|
| `<nº>` | número da issue, como `42` |
| `<descricao>` | poucas palavras com hífens, sem acento, como `validar-cadastro` |
| `<arquivo>` | caminho de cada arquivo alterado |

---

## 1. Issue

No repositório: **Issues → New issue**.

**Título:** o que será feito, em uma frase curta.

**Descrição (modelo):**

```markdown
## Objetivo
<O que deve ser feito e por quê.>

## O que fazer
- [ ] <tarefa 1>
- [ ] <tarefa 2>

## Critérios de aceite
- <como saber que está pronto>
- <testes que precisam passar>
```

**Barra da direita:**

| Campo | O que marcar |
|---|---|
| Assignees | Você |
| Labels | O tipo da mudança (ex.: `enhancement`) |
| Projects | O quadro do projeto |
| Milestone | A versão ou entrega atual |

Clique em **Submit new issue** e **anote o número**. No quadro, mova o card para **Em andamento**.

---

## 2. Branch saindo da `develop`

```powershell
git switch develop
```
Muda para a branch `develop`.

```powershell
git pull origin develop
```
Baixa do GitHub o que os colegas já integraram. Assim a feature começa da versão mais recente.

```powershell
git switch -c feature/<nº>-<descricao>
```
Cria a branch nova a partir de onde você está e já muda para ela. O `-c` significa "criar".

---

## 3. Implementar e testar

1. Faça as alterações.
2. Rode os testes e a verificação de qualidade do projeto (por exemplo, `mvn test`, `npm test` ou o lint).
3. Teste o comportamento na aplicação, se a mudança for visível.

---

## 4. Commit e push

```powershell
git status --short
```
Lista o que mudou: `M` é arquivo modificado e `??` é arquivo novo. Confira que não há senha, `.env`, chave `.pem`, banco de dados local ou arquivo gerado na lista.

```powershell
git diff
```
Mostra linha a linha o que mudou nos arquivos modificados. Saia com `q`.

```powershell
git add <arquivo1> <arquivo2>
```
Coloca **só esses arquivos** no próximo commit. Evite `git add .`, que pega tudo, inclusive o que não deveria subir.

```powershell
git commit -m "<tipo>(<area>): <o que mudou> refs #<nº>"
```
Grava o commit com a mensagem. Tipos comuns:

| Tipo | Quando usar |
|---|---|
| `feat` | funcionalidade nova |
| `fix` | correção de defeito |
| `test` | testes |
| `docs` | documentação |
| `ci` | pipeline |
| `build` | dependências, Dockerfile, empacotamento |
| `refactor` | reorganização sem mudar o comportamento |

```powershell
git push -u origin feature/<nº>-<descricao>
```
Envia a branch para o GitHub. O `-u` liga a branch local à remota; nos próximos pushes basta `git push`.

**Boas práticas:**
- Commits pequenos, **uma mudança cada**, com a mensagem dizendo o que mudou e por quê.
- `refs #<nº>` liga o commit à issue sem fechá-la. `closes #<nº>` marca para fechar, mas só fecha sozinho quando o código chega à branch padrão (normalmente a `main`).

---

## 5. Pipeline (se o projeto tiver)

Se a pipeline roda num **fork**, envie a branch para a `develop` do fork e aguarde a execução:

```powershell
git push fork feature/<nº>-<descricao>:develop
```
Envia a sua branch para a branch `develop` do remoto `fork`. O formato é `origem:destino`. Se o Git recusar porque a `develop` do fork tem commits que a sua branch não tem, traga a `develop` para a branch com `git merge develop --no-edit` e tente de novo.

Copie o link da execução aprovada, que vai na descrição do PR.

---

## 6. Pull Request para a `develop`

1. No GitHub: **Compare & pull request** (ou **Pull requests → New pull request**).
2. **base:** `develop` ← **compare:** `feature/<nº>-<descricao>`. ⚠️ Confira a base: o GitHub costuma sugerir a `main`.
3. **Título:** `<tipo>(<area>): <resumo> (#<nº>)`
4. **Descrição (modelo):**

```markdown
## Objetivo
<O que o PR resolve.>

Refs #<nº>

## Alterações
- `<arquivo>`: <o que mudou>

## Como testar
1. <passo>
2. <resultado esperado>

## Validação
- <testes executados e resultado>
- Pipeline aprovada: <link da execução>
```

5. **Barra da direita:** **Reviewers** = a outra pessoa; **Assignees** = você; **Labels**, **Projects** e **Milestone** = os mesmos da issue; **Development** = a issue.
6. Clique em **Create pull request**, avise o revisor e mova o card para **Em revisão**.

Se o revisor pedir ajustes: faça novos commits na mesma branch e dê `git push`. O PR se atualiza sozinho.

---

## 7. Merge

Depois da aprovação:

1. **Merge pull request → Confirm merge → Delete branch**.
2. **Feche a issue à mão** (**Close issue**), com um comentário como `Entregue no PR #<nº do PR>.` Como a base é a `develop`, ela não fecha sozinha.
3. Mova o card para **Concluído**.

---

## 8. Limpeza

```powershell
git switch develop
```
```powershell
git pull origin develop
```
Volta para a `develop` e baixa o merge que acabou de acontecer.

```powershell
git branch -d feature/<nº>-<descricao>
```
Apaga a cópia local da branch. O `-d` minúsculo é seguro: o Git recusa se o conteúdo ainda não foi integrado.

---

## Checklist da feature

- [ ] Issue criada, com responsável, label, quadro e milestone; card em Em andamento
- [ ] Branch `feature/<nº>-<descricao>` criada a partir da `develop` atualizada
- [ ] Alteração testada
- [ ] `git status` sem arquivos sensíveis ou gerados
- [ ] Commits pequenos com `refs #<nº>` e push
- [ ] Pipeline aprovada (se houver) e link anotado
- [ ] PR com **base `develop`**, revisor marcado, card em Em revisão
- [ ] Merge depois da aprovação, branch apagada no GitHub
- [ ] Issue fechada à mão, card em Concluído
- [ ] `develop` local atualizada e branch local apagada
