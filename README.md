# clone-tabnews-ia

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA<br><br>

## AÇÕES, COMMITS E PROMPTS

### [001 - Initial commit](https://github.com/petersonvdf/clone-tabnews-ia/commit/c4ef9b8fda87616da8510f03cbf1af9299061e3f)

- CRIAR UMA CONTA NO GITHUB

- CRIAR O REPOSITÓRIO COM O NAME "clone-tabnews-ia" E A DESCRIPTION "Implementação do https:<span></span>//tabnews.com.br para o https:<span></span>//curso.dev utilizando agentes de IA"

- DEFINIR VISIBILIDADE PRIVADA

- MARCAR A OPÇÃO DE ADICIONAR README

- NÃO MARCAR AS OPÇÕES ".gitignore" E "license"

- ABRIR O PROJETO COM O "Codespaces"

- INSTALAR E ACESSAR O "Claude"

### [002 - Migra página de nomes para Next.js 16.2.12](https://github.com/petersonvdf/clone-tabnews-ia/commit/691978e1a4cb1108ab6ca0bd0e9cafa9ab8fc8e3)

- ***PROMPT 01:*** "Crie um site simples usando HTML, com a página inicial contendo apenas a seguinte lista de nomes, centralizada, com fonte grande e em maiúsculo: FILIPE, RENATA, OLIVER, LILY, e MIKI."

- ***PROMPT 02:*** "Sirva essa página da forma mais trivial possível daqui mesmo do ambiente de desenvolvimento para que eu possa visualizar ela do navegador."

- ***PROMPT 03:*** "Migre este site para o Next.js versão 16.2.12, da forma mais simples possível, com o mínimo de código necessário, seguindo as convenções modernas do Next.js"

- ***PROMPT 04:*** "Envie essas alterações para a branch principal do repositório remoto no GitHub"

- CRIAR UMA CONTA NA VERCEL

- INTEGRAR A CONTA AO GITHUB

- IMPORTAR E REALIZAR O DEPLOY DO PROJETO

### [003 - Adiciona instruções para agentes de IA](https://github.com/petersonvdf/clone-tabnews-ia/commit/dbd3a9b679ad5fb03830ca514a0c94cca4119b3b)

- ***PROMPT 01:*** "Que projeto é esse que estamos construindo?"

- ***PROMPT 02:*** "Crie um arquivo CLAUDE.md no diretório desse projeto e coloque dentro dele o que você acabou de descobrir"

- ***PROMPT 03:*** "Crie um arquivo AGENTS.md no diretório desse projeto e copie para dentro dele o conteúdo do CLAUDE.md. Depois remova o conteúdo do CLAUDE.md e no lugar dele apenas importe o novo arquivo da seguinte forma: @AGENTS.md"

- ***PROMPT 04:*** "Remova do AGENTS.md as informações que tem prazo de validade curto, como a que fala sobre o estado atual do projeto, e também as que não são genéricas o suficiente para serem úteis em todas as sessões e para todos os agentes"

- ***PROMPT 05:*** "Envie essas alterações para a branch principal do repositório remoto no GitHub"

### [004 - Cria página "Em Construção" com confete e total de conteúdos](https://github.com/petersonvdf/clone-tabnews-ia/commit/5068ea5e5b55ad5130910f901caaa2045064b9c2)

- ***PROMPT 01:*** "Substitua a página inicial por uma página "Em Construção" com a frase: "Estamos neste exato momento reconstruindo o TabNews', um lugar na internet para quem trabalha com tecnologia e precisa consumir conteúdos com valor concreto". Embaixo dela, mostre o total de conteúdos publicados no TabNews, lido da API pública a cada acesso, e coloque um link para o site oficial. Ao carregar, a página deve disparar uma animação de confete com a biblioteca react-confetti."

- ***PROMPT 02:*** "Roda o dev server pra eu ver"

- ***PROMPT 03:*** "Instale o Google Chrome e adicione o MCP do Chrome DevTools no escopo do usuário, configurado para esse ambiente."

- ***PROMPT 04:*** "Meça a performance da nossa página inicial no navegador, da forma que um visitante veria ela."

### [005 - Adiciona skill vercel-react-best-practices para agentes de IA](https://github.com/petersonvdf/clone-tabnews-ia/commit/6683a43e4641d8630a7c6a66dd5bdea9ab2cfcef)

- ACESSAR O DIRETÓRIO DE SKILLS: "skills.sh"

- PROCURAR PELA SKILL "vercel-react-best-practices" PARA OBTER O COMANDO DE INSTALAÇÃO

- INSTALAR PELO TERMINAL: "npx skills add https:<span></span>//github.com/vercel-labs/agents-skills --skill vercel-react-best-practices --yes"

- ***PROMPT 01:*** "Revise a página inicial em busca de melhorias de performance e aplique o que fizer sentido"

- ***PROMPT 02:*** "Meça novamente a performance da página inicial e compare com os resultados de antes"

- ***PROMPT 03:*** "Envie todas as alterações atuais do repositório para a branch principal no GitHub"

- ***PROMPT 04:*** "Inclua a pasta .claude/ também"

### [006 - Configura ESLint e Prettier](https://github.com/petersonvdf/clone-tabnews-ia/commit/0e31bcb7377a3e9b93b4c483021923307c7da176)

- ***PROMPT 01:*** "Configure o ESLint neste projeto seguindo a documentação oficial do Next.js. Ainda não corrija os erros."

- ***PROMPT 02:*** "Agora corrija o erro do lint"

- ***PROMPT 03:*** "Configure o Prettier neste projeto e formate os arquivos"

- ***PROMPT 04:*** "Faça o commit e o push na main"

### [007 - Configura hook de pre-commit com Husky e lint-staged](https://github.com/petersonvdf/clone-tabnews-ia/commit/47fa58544597b7dba40e6040fc6df834f26e5ad4)

- ***PROMPT 01:*** "Configure um hook de pre-commit com o Husky e o lint-staged, que rode o ESLint e o Prettier. Siga a documentação oficial da versão instalada. No fim, teste num clone temporário casos de erro e de sucesso na formatação e no lint, e me mostre o resultado."

- ***PROMPT 02:*** "Faça o commit e push na main"

### [008 - Adiciona workflow de linting com ESLint e Prettier](https://github.com/petersonvdf/clone-tabnews-ia/commit/dcb8ad882605b488631b45732c7b8eee168a13ba)

### [009 - Merge pull request #1 from petersonvdf/ci/linting](https://github.com/petersonvdf/clone-tabnews-ia/pull/1)

- ***PROMPT 01:*** "Crie um workflow do GitHub Actions que rode as verificações do ESLint e Prettier nos pull requests. Use as versões mais recentes das actions"
  
- ***PROMPT 02:*** "Abra um pull request com um erro do ESLint e outro do Prettier"

- NA PÁGINA DO PROJETO NO GITHUB, CRIAR RULESET PARA A BRANCH MAIN:

  - STATUS ATIVO;

  - PROIBIR DELETE;

  - PROIBIR PUSH FORCE;

  - REQUIRE PULL REQUEST;

  - REQUIRE CHECKS APENAS DO ESLINT E PRETTIER

- MUDAR O REPOSITÓRIO PARA PÚBLICO
  
- ***PROMPT 03:*** "Remova o commit com os erros, mas não faça o merge ainda"

- APROVAR O MERGE DO PULL REQUEST PELA PÁGINA DO GITHUB

### [010 - Configura Vitest com testes de integração das páginas](https://github.com/petersonvdf/clone-tabnews-ia/commit/bc74763ba32eaef45362026bf2b7a68e11a96c58)

### [011 - Adiciona workflow de testes com Vitest](https://github.com/petersonvdf/clone-tabnews-ia/commit/52d36d6c5e50a9e8b58ab4f34335c4a0b42d68c7)

### [012 - Quebra a home de propósito para testar o CI](https://github.com/petersonvdf/clone-tabnews-ia/commit/1773a075b201843c10ea0c5ab705b23101d86ff8)

### [013 - Verifica o título da home no h1 em vez de no HTML inteiro](https://github.com/petersonvdf/clone-tabnews-ia/commit/ed8e8d6e70b1a6cfdd45db8b0fa14c30b02f8305)

### [014 - Reverte a quebra proposital da home](https://github.com/petersonvdf/clone-tabnews-ia/commit/75cb0bb230ef231166448b5bddaf9f1f5493a8bb)

### [015 - Merge pull request #3 from petersonvdf/ci/testes](https://github.com/petersonvdf/clone-tabnews-ia/commit/c11ce8e9ad57540f3445ecfbaee54d243470fab8)

- ***PROMPT 01:*** "Volte para a main e apague a branch antiga"
  
- ***PROMPT 02:*** "Sim, apaga no remoto também"

- ***PROMPT 03:*** "Configure o Vitest com um comando que faça o build e verifique que a home retorna 200 e mostra "Em construção" e que um endereço que não existe retorna 404. No fim, o comando deve desligar o servidor."

- ***PROMPT 04:*** "Coloque o npm test no CI, depois abra um PR com a home quebrada de propósito e acompanhe os checks"

- NA PÁGINA DE CONFIGURAÇÕES DO PROJETO NO GITHUB, ALTERAR A RULESET CRIADA ANTERIORMENTE:

  - ADICIONAR REQUIRE CHECK DO VITEST

- ***PROMPT 05:*** "Remova os erros, mas não faça o merge ainda"

- ***PROMPT 06:*** "Faça o merge e volte para a main"

### [016 - Adiciona Postgres local e a rota /api/v1/status](https://github.com/petersonvdf/clone-tabnews-ia/commit/4ab63ceb7264f57f935abac0a992f0fec94bcbbc)

### [017 - Adiciona o plugin do Vitest ao ESLint](https://github.com/petersonvdf/clone-tabnews-ia/commit/a5492581e5ace48348f2b22aef7ff0c1c74195ff)

### [018 - Quebra a versão do banco na rota de status de propósito para testar o CI](https://github.com/petersonvdf/clone-tabnews-ia/commit/5ef64ab5306a94bce41e46dd1848b5b0bc4562de)

### [019 - Adiciona teste sem expect de propósito para testar o CI](https://github.com/petersonvdf/clone-tabnews-ia/commit/7eef56603b023a31dcb8ba87aa6975df1e7c91d5)

### [020 - Reverte o teste sem expect proposital](https://github.com/petersonvdf/clone-tabnews-ia/commit/a0546f73e9971b84bd562fc16d750359b3706dcd)

### [021 - Reverte a quebra proposital da versão do banco na rota de status](https://github.com/petersonvdf/clone-tabnews-ia/commit/975795b5fcab6f13d9bb1e5c32d542dc703a3a89)

### [022 - Usa a DATABASE_URL com SSL quando ela existir](https://github.com/petersonvdf/clone-tabnews-ia/commit/f546cb62c308cedf8aa67628fba4248a97255633)

### [023 - Merge pull request #4 from petersonvdf/feat/status](https://github.com/petersonvdf/clone-tabnews-ia/commit/1d261993d456810048baa58b1e10281ce8a33cfb)

- ***PROMPT 01:*** "Instale o Postgres 19.0 para o banco local, rodando no Docker, com as credenciais num .env.development."

- ***PROMPT 02:*** "Crie a rota /api/v1/status, que deve retornar a data e a hora atual, e também a versão, o máximo de conexões e as conexões abertas do banco de dados. Toda rota precisa de um teste E2E, que acessa o servidor e o banco de verdade. Registre essa regra no AGENTS.md."

- ***PROMPT 03:*** "Adicione o plugin do Vitest ao ESLint"

- ***PROMPT 04:*** "Abra um PR com a rota retornando a versão errada do banco de propósito, e com um teste novo sem expect, e acompanhe os checks."

- ***PROMPT 05:*** "Reverta as quebras e acompanhe os checks até ficarem verdes"

- ACESSE A NOVA ROTA NO AMBIENTE DE HOMOLOGAÇÃO DA VERCEL

  - CONFIRA O NAVEGADOR EXIBINDO ERRO 500

- CRIAR UMA CONTA EM "neon.com"

  - CRIAR UM PROJETO CHAMADO "clone-tabnews-ia-preview"

  - ALTERAR A REGION PARA "AWS US EAST 1 (N. VIRGINIA)"

  - ALTERAR A VERSÃO DO BANCO POSTGRES PARA "19"

  - COPIAR A DATABASE_URL SEM POOL DE CONEXÃO QUE FOI INFORMADA

- CRIAR A VARIÁVEL DE AMBIENTE NA VERCEL COM O TIPO SECRET PARA O AMBIENTE DE PREVIEW

- ***PROMPT 01:*** "Cadastrei na Vercel a DATABASE_URL de um banco Postgres do Neon para o Preview. Quando ela existir, prefira ela em vez das credenciais separadas, e adicione suporte a SSL. Faça o commit e o push e quando o deploy terminar me devolva o link da rota /api/v1/status do preview"

- FAZER O MESMO PARA PRODUCTION

- ***PROMPT 02:*** "funcionou, retornou a versão do Postgres. Já cadastrei também a variável para o banco de produção. Faça o merge e teste a rota /api/v1/status no domínio de produção"

- ***PROMPT 03:*** "volta pra main e atualiza"

- ***PROMPT 04:*** "pode apagar a branch local e remota"

### [024 - Adiciona o GitHub Flow às instruções do AGENTS.md](https://github.com/petersonvdf/clone-tabnews-ia/commit/864e65a396defe7dc8e71aa941c4a147fd48ec5a)

### [025 - Merge pull request #5 from petersonvdf/docs/github-flow](https://github.com/petersonvdf/clone-tabnews-ia/commit/e97f9b402c8fba68f00e408d8534a69e2d42a5aa)

- ***PROMPT 01:*** "Coloque no AGENTS.md uma regra para seguir o GitHub Flow, sempre partindo da main atualizada, e para apagar a branch local e a remota depois do merge. Depois, abra o PR e faça o merge."

### [026 - Fixa o Node.js na versão 26](https://github.com/petersonvdf/clone-tabnews-ia/commit/fe67f6cdc6dbe6575d043d75ae844d1e89df0f5f)

### [027 - Merge pull request #6 from petersonvdf/chore/node-26](https://github.com/petersonvdf/clone-tabnews-ia/commit/d142985da131282d20eeb990f26056c30ea9fb60)

- ***PROMPT 02:*** "Fixe o Node.js na versão 26 no package.json, e aponte o CI para essa informação. Coloque essa versão no arquivo de configuração do nvm, e faça ele usar ela por padrão. Depois, abra o PR e faça o merge."

### [028 - Adiciona regras recomendadas ao ESLint e bloqueia mocks nos testes](https://github.com/petersonvdf/clone-tabnews-ia/commit/5c99671464495dedcd886724969eef204a031d64)

### [029 - Adiciona erros propositais para validar o CI](https://github.com/petersonvdf/clone-tabnews-ia/commit/0035a24f8f3383c58ff01e882e554a89366213d0)

### [030 - Remove os erros propositais](https://github.com/petersonvdf/clone-tabnews-ia/commit/565e9d08d9587489d76f388ff4279e691e08f4cf)

### [031 - Merge pull request #7 from petersonvdf/chore/eslint-recomendado](https://github.com/petersonvdf/clone-tabnews-ia/commit/ef22cf4e0fe1c7e6f7d266e99e1f417508141bf5)

- ***PROMPT 03:*** "Adicione as regras recomendadas do Javascript ao ESLint, seguindo a documentação oficial da versão instalada. Faça o ESLint bloquear mocks nos testes, conforme a regra do AGENTS.md, usando o plugin do Vitest. Ative também o expect.requireAssertions no Vitest. Abra o PR com uma variável não usada, um mock e um teste com um expect que nunca é executado. Se os checks travarem o CI como deveriam, remova os erros e faça o merge."
