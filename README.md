# Equilibra · 1.ª edição de 2027

Site estático em português de Portugal para o programa online de Lisa Bompastor e Sara Lucas. A edição decorre de 10 de fevereiro a 10 de maio de 2027.

## Ver e editar

Abre `index.html` num navegador. Também podes servir a pasta com `python3 -m http.server 3000` e abrir `http://localhost:3000`. Não é necessário instalar bibliotecas nem compilar o site.

- **index.html** contém os textos, as ligações, os perfis, os preços, os encontros e as perguntas frequentes.
- **site.css** controla o aspeto da página. As cores, as margens e os tipos de letra estão no início do ficheiro.
- **site.js** controla a galeria, o menu, as fotografias das três áreas e os filtros de mês. O conteúdo, o formulário externo e as datas continuam acessíveis sem JavaScript.
- **img/** e **fonts/** contêm os recursos locais. Mantém a estrutura das pastas.
- **equilibra-2027.ics** contém os 12 encontros de grupo, às 21h de Portugal continental. Os horários estão guardados em UTC, com a mudança de hora em março. Se mudares as datas, atualiza também a secção do calendário no HTML.

A lista de espera abre o Google Forms **EQUILIBRA | Quero receber novidades**. O formulário recebe manifestações de interesse. As candidaturas abrem em janeiro de 2027. A página não guarda dados pessoais nem envia mensagens automáticas. Para mudar o formulário, substitui os dois endereços de Google Forms em `index.html`.

## Identidade e publicação

Mantiveram-se o logótipo original com Versailles, a Gidole e a Brittany já presentes no repositório. Os títulos usam Cormorant Garamond, com licença SIL OFL incluída. A documentação original indica que a Versailles não tem licença web disponível. As fotografias das duas profissionais foram escolhidas a partir do ensaio destinado ao site. O crédito do ensaio e a licença de utilização web da Brittany devem ser confirmados antes da divulgação.

O endereço público é [programa-equilibra.github.io](https://programa-equilibra.github.io/). A página do endereço anterior encaminha os visitantes para o mesmo ponto da página nova, incluindo as ligações a secções e os parâmetros da ligação.

Para publicar uma alteração, edita `main` em [lisabompastor-source/Equilibra](https://github.com/lisabompastor-source/Equilibra) e atualiza os ficheiros de publicação na raiz de `gh-pages` no mesmo repositório. Em [programa-equilibra/programa-equilibra.github.io](https://github.com/programa-equilibra/programa-equilibra.github.io), seleciona cada uma das duas branches e usa **Sync fork** e **Update branch** para trazer as alterações. O GitHub Pages publica a raiz de `gh-pages`. Confirma a publicação no endereço novo.
