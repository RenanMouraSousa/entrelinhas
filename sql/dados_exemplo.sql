-- DADOS DE EXEMPLO (opcional): deixa o site com as mesmas matérias do site de demonstração.
-- Rode DEPOIS de criar o seu usuário em Authentication > Users e de rodar o setup.sql.
-- As matérias entram no nome do primeiro perfil cadastrado. Dá para editar ou excluir tudo pelo painel.

insert into public.materias (titulo, categoria, resumo, conteudo, imagem_url, tempo_leitura, created_at, autor_id)
select v.titulo, v.categoria, v.resumo, v.conteudo, v.imagem_url, v.tempo_leitura, v.created_at,
       (select id from public.perfis order by created_at limit 1)
from (values
  ('Novas reformas econômicas prometem transformar o cenário político nacional nos próximos meses', 'Política', 'Especialistas analisam o impacto das mudanças propostas pelo governo e como elas podem afetar a vida dos cidadãos brasileiros nos próximos anos.', 'Especialistas analisam o impacto das mudanças propostas pelo governo e como elas podem afetar a vida dos cidadãos brasileiros nos próximos anos.

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/800/400?random=1', 8, now() - interval '1 hours'),
  ('Inteligência artificial revoluciona o mercado de trabalho brasileiro', 'Tecnologia', null, 'Inteligência artificial revoluciona o mercado de trabalho brasileiro

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/400/200?random=2', 5, now() - interval '3 hours'),
  ('Seleção brasileira se prepara para as eliminatórias da Copa', 'Esportes', null, 'Seleção brasileira se prepara para as eliminatórias da Copa

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/400/200?random=3', 5, now() - interval '5 hours'),
  ('Bolsa de valores atinge recorde histórico nesta segunda-feira', 'Economia', null, 'Bolsa de valores atinge recorde histórico nesta segunda-feira

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/400/200?random=4', 5, now() - interval '7 hours'),
  ('Cúpula internacional discute mudanças climáticas em Genebra', 'Mundo', 'Líderes de mais de 50 países se reúnem para debater novas metas de redução de emissões.', 'Líderes de mais de 50 países se reúnem para debater novas metas de redução de emissões.

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/400/250?random=5', 5, now() - interval '9 hours'),
  ('Festival de cinema brasileiro bate recorde de público em 2026', 'Cultura', 'Evento reuniu mais de 200 mil espectadores e lançou 30 novos filmes nacionais.', 'Evento reuniu mais de 200 mil espectadores e lançou 30 novos filmes nacionais.

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/400/250?random=6', 4, now() - interval '11 hours'),
  ('Nova pesquisa revela benefícios da alimentação mediterrânea', 'Saúde', 'Estudo com 10 mil participantes mostra redução de 30% em doenças cardiovasculares.', 'Estudo com 10 mil participantes mostra redução de 30% em doenças cardiovasculares.

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/400/250?random=7', 6, now() - interval '13 hours'),
  ('Startup brasileira desenvolve app de educação para áreas rurais', 'Tecnologia', 'Plataforma já atende mais de 50 mil estudantes em regiões com pouco acesso à internet.', 'Plataforma já atende mais de 50 mil estudantes em regiões com pouco acesso à internet.

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/400/250?random=8', 5, now() - interval '15 hours'),
  ('Campeonato brasileiro entra na reta final com disputa acirrada', 'Esportes', 'Três times brigam pelo título a apenas 5 rodadas do fim da competição.', 'Três times brigam pelo título a apenas 5 rodadas do fim da competição.

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/400/250?random=9', 3, now() - interval '17 hours'),
  ('Inflação desacelera e banco central sinaliza nova queda de juros', 'Economia', 'Índice ficou abaixo do esperado e mercado projeta alívio para o crédito.', 'Índice ficou abaixo do esperado e mercado projeta alívio para o crédito.

Esta é uma matéria de exemplo. Você pode editá-la ou excluí-la no seu painel.', 'https://picsum.photos/400/250?random=10', 7, now() - interval '19 hours'),
  ('Participação política começa no cotidiano', 'Opinião', 'A democracia se fortalece quando informação, escuta e participação fazem parte da vida diária.', 'A política não acontece apenas durante as eleições ou dentro das instituições. Ela também está nas decisões que afetam a comunidade, nos serviços públicos e nos espaços em que as pessoas discutem o futuro que desejam construir.

Para participar com responsabilidade, é importante buscar informação, comparar argumentos e cobrar explicações de quem toma decisões. O diálogo não exige que todos pensem igual; exige disposição para ouvir e apresentar razões com respeito.

Uma sociedade mais participativa depende de instituições transparentes e de cidadãos que acompanhem os assuntos públicos. Esse compromisso cotidiano ajuda a transformar demandas coletivas em prioridades concretas.', null, 4, now() - interval '21 hours'),
  ('Uma economia melhor precisa caber na vida real', 'Opinião', 'Indicadores são importantes, mas o debate econômico também deve considerar segurança, renda e oportunidades.', 'A economia costuma ser apresentada por números, mas seu efeito mais próximo aparece nas escolhas de cada família: como organizar o orçamento, procurar trabalho, estudar e planejar o futuro. Por isso, o debate não deveria se limitar a resultados agregados.

Políticas econômicas precisam ser explicadas com clareza e avaliadas também pelo modo como distribuem oportunidades. Acesso à educação, condições dignas de trabalho e previsibilidade ajudam as pessoas a tomar decisões com mais autonomia.

Crescimento e responsabilidade fiscal são temas relevantes, mas ganham sentido quando acompanhados de inclusão e mobilidade social. Uma economia saudável deve ampliar possibilidades sem deixar de olhar para quem enfrenta mais barreiras.', null, 4, now() - interval '23 hours'),
  ('Cooperação internacional precisa ouvir as pessoas', 'Opinião', 'Acordos entre países são mais sólidos quando consideram as comunidades que vivem seus efeitos.', 'Os desafios que atravessam fronteiras não podem ser resolvidos por um país isoladamente. Mudanças ambientais, deslocamentos populacionais e crises humanitárias exigem diálogo e compromisso entre diferentes governos e sociedades.

Ainda assim, a cooperação não deve ficar restrita a reuniões e declarações. As comunidades diretamente afetadas precisam ter espaço para compartilhar experiências e participar das decisões que influenciam suas vidas.

A colaboração internacional se torna mais legítima quando combina objetivos comuns com respeito às diferenças locais. Ouvir, prestar contas e manter compromissos ao longo do tempo são passos essenciais para que a solidariedade se converta em ação.', null, 4, now() - interval '25 hours'),
  ('Inovação com responsabilidade amplia oportunidades', 'Opinião', 'Novas ferramentas devem ser avaliadas pelo benefício que oferecem e pelos direitos que precisam proteger.', 'A tecnologia pode facilitar tarefas, conectar pessoas e abrir caminhos para aprender e trabalhar. Mas novidade, por si só, não significa progresso: é preciso perguntar quem consegue acessar essas ferramentas e quais necessidades elas realmente atendem.

Privacidade, transparência e possibilidade de contestar decisões automatizadas devem fazer parte do desenvolvimento tecnológico desde o início. Essas garantias ajudam a construir confiança e reduzem o risco de que sistemas ampliem desigualdades existentes.

Inovar com responsabilidade também significa investir em formação e oferecer alternativas acessíveis. O melhor avanço é aquele que coloca as pessoas no centro e permite que mais gente participe dos benefícios.', null, 4, now() - interval '27 hours'),
  ('O esporte de base merece mais protagonismo', 'Opinião', 'A formação esportiva também ensina convivência, disciplina e pertencimento.', 'O esporte de alto rendimento atrai atenção, mas a prática esportiva começa muito antes das grandes competições. Quadras, clubes comunitários e projetos locais podem ser espaços de convivência e descoberta para crianças e jovens.

Garantir orientação, equipamentos e locais seguros para a prática ajuda a tornar o esporte mais acessível. Esse apoio não deve depender apenas da busca por novos talentos: participar e se desenvolver já são resultados importantes.

Valorizar a base é reconhecer que o esporte contribui para a saúde, a confiança e o trabalho em equipe. Quando as comunidades têm condições de praticar, o legado vai além do placar.', null, 4, now() - interval '29 hours'),
  ('Cultura é parte essencial da vida coletiva', 'Opinião', 'Acesso à cultura fortalece identidades, amplia repertórios e aproxima diferentes histórias.', 'A cultura está nos livros, na música e no cinema, mas também nas tradições, nos encontros e nas formas como cada comunidade conta sua própria história. Reconhecer essa diversidade é valorizar as pessoas que produzem e compartilham conhecimento.

Para que mais pessoas participem da vida cultural, é importante que atividades e espaços estejam presentes em diferentes bairros e possam ser acessados por públicos variados. Apoiar a produção local contribui para que novas vozes encontrem caminhos para circular.

Cultura não é um complemento dispensável: ela ajuda a construir pertencimento e a imaginar outras possibilidades. Investir em acesso e criação é investir na capacidade de uma sociedade compreender a si mesma.', null, 4, now() - interval '31 hours')
) as v(titulo, categoria, resumo, conteudo, imagem_url, tempo_leitura, created_at)
where exists (select 1 from public.perfis);
