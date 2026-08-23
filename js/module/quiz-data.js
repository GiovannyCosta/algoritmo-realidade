export const categorias = {
  acesso: {
    nome: 'Senhas e acesso',
    dica: 'Crie senhas longas e diferentes e ative a verificação em duas etapas nas contas mais importantes.',
  },
  golpes: {
    nome: 'Golpes e mensagens',
    dica: 'Confirme pedidos por outro canal e não clique em links recebidos com urgência, ameaça ou promessa de prêmio.',
  },
  privacidade: {
    nome: 'Privacidade e exposição',
    dica: 'Revise público, localização, marcações e informações visíveis nos seus perfis.',
  },
  aplicativos: {
    nome: 'Aplicativos e dispositivos',
    dica: 'Remova permissões sem finalidade clara e mantenha sistemas e aplicativos atualizados.',
  },
  convivencia: {
    nome: 'Convivência e bem-estar',
    dica: 'Bloqueie abusos, preserve evidências e procure uma pessoa de confiança quando algo incomodar ou ameaçar você.',
  },
};

const respostas = (itens) => itens.map(([texto, pontos]) => ({ texto, pontos }));

export const perguntas = [
  {
    categoria: 'acesso',
    texto: 'Você vai criar uma conta nova para um jogo. Como escolhe a senha?',
    opcoes: respostas([
      ['Crio uma senha longa e exclusiva, de preferência com um gerenciador.', 3],
      ['Mudo alguns caracteres de uma senha que já uso.', 1],
      ['Uso nome, aniversário ou uma sequência fácil de lembrar.', 0],
      ['Peço uma senha forte ao navegador e salvo com segurança.', 3],
    ]),
  },
  {
    categoria: 'acesso',
    texto: 'Uma rede social oferece verificação em duas etapas. O que você faz?',
    opcoes: respostas([
      ['Ativo e guardo os códigos de recuperação em local seguro.', 3],
      ['Ativo apenas se alguém tentar entrar na conta.', 1],
      ['Não ativo porque a senha já parece suficiente.', 0],
      ['Ativo, mas envio o código de acesso se um amigo pedir.', 0],
    ]),
  },
  {
    categoria: 'golpes',
    texto:
      'Chega uma mensagem dizendo que você ganhou um prêmio e precisa clicar agora. Como reage?',
    opcoes: respostas([
      ['Clico para não perder o prazo.', 0],
      ['Respondo pedindo mais informações.', 1],
      ['Não clico; verifico o remetente e busco o canal oficial por conta própria.', 3],
      ['Encaminho para amigos perguntando se é verdade.', 1],
    ]),
  },
  {
    categoria: 'golpes',
    texto: 'Um conhecido pede por mensagem um código que chegou ao seu celular. O que você faria?',
    opcoes: respostas([
      ['Envio, pois reconheço a foto do perfil.', 0],
      ['Confirmo por ligação ou pessoalmente e nunca compartilho código de acesso.', 3],
      ['Envio só parte do código.', 0],
      ['Ignoro sem verificar se a conta da pessoa foi invadida.', 2],
    ]),
  },
  {
    categoria: 'privacidade',
    texto: 'Você publica uma foto durante um passeio. Qual opção mais se aproxima do seu hábito?',
    opcoes: respostas([
      ['Marco a localização exata enquanto ainda estou no local.', 0],
      ['Publico depois, sem revelar rotina ou localização precisa, e reviso quem verá.', 3],
      ['Publico para todos porque a foto não mostra meu endereço.', 1],
      ['Deixo outra pessoa decidir o que marcar sobre mim.', 1],
    ]),
  },
  {
    categoria: 'privacidade',
    texto: 'Ao revisar seu perfil, você percebe escola, telefone e rotina visíveis. O que faz?',
    opcoes: respostas([
      ['Mantenho tudo: essas informações ajudam novos amigos.', 0],
      ['Retiro dados desnecessários e ajusto o público das publicações.', 3],
      ['Escondo apenas o telefone.', 2],
      ['Crio outro perfil com as mesmas informações.', 0],
    ]),
  },
  {
    categoria: 'aplicativos',
    texto:
      'Um aplicativo de lanterna pede acesso a contatos, microfone e localização. Como decide?',
    opcoes: respostas([
      ['Aceito tudo para o aplicativo funcionar.', 0],
      ['Nego o que não combina com a função e procuro outra opção se necessário.', 3],
      ['Aceito e tento lembrar de remover depois.', 1],
      ['Permito apenas a localização o tempo todo.', 1],
    ]),
  },
  {
    categoria: 'aplicativos',
    texto: 'Você precisa acessar uma conta importante em um Wi-Fi público. O que faz?',
    opcoes: respostas([
      ['Uso a rede e salvo a senha no computador compartilhado.', 0],
      ['Se puder, espero ou uso minha rede móvel; evito operações sensíveis na rede pública.', 3],
      ['Acesso normalmente se a rede tiver senha.', 1],
      ['Peço a senha do Wi-Fi a uma pessoa desconhecida.', 0],
    ]),
  },
  {
    categoria: 'convivencia',
    texto:
      'Um perfil desconhecido insiste em conversar e pede foto, escola e endereço. Como reage?',
    opcoes: respostas([
      ['Envio só a escola para parecer educado.', 0],
      ['Não compartilho, bloqueio e procuro ajuda se houver pressão ou ameaça.', 3],
      ['Continuo conversando para descobrir quem é.', 1],
      ['Passo uma informação falsa e marco um encontro.', 0],
    ]),
  },
  {
    categoria: 'convivencia',
    texto: 'Você recebe mensagens ofensivas repetidas em um grupo. Qual seria sua atitude?',
    opcoes: respostas([
      ['Apago tudo e fico em silêncio.', 1],
      ['Respondo com ofensas maiores.', 0],
      ['Guardo evidências, bloqueio ou denuncio e converso com alguém de confiança.', 3],
      ['Compartilho as mensagens publicamente com dados da pessoa.', 0],
    ]),
  },
  {
    categoria: 'aplicativos',
    texto: 'Seu celular avisa que há atualizações de segurança. O que costuma fazer?',
    opcoes: respostas([
      ['Atualizo por canal oficial e mantenho cópia de segurança.', 3],
      ['Adio por meses porque atualização só muda o visual.', 0],
      ['Baixo uma versão enviada em um link de grupo.', 0],
      ['Atualizo quando sobra tempo, sem conferir a origem.', 1],
    ]),
  },
  {
    categoria: 'convivencia',
    texto:
      'Você percebe que o uso das redes está atrapalhando sono, estudo ou humor. Qual é o próximo passo?',
    opcoes: respostas([
      ['Ignoro, porque isso acontece com todo mundo.', 0],
      ['Defino pausas e horários e busco apoio se não conseguir melhorar sozinho.', 3],
      ['Apago todas as contas imediatamente, sem conversar com ninguém.', 1],
      ['Troco uma rede social por outra e mantenho a mesma rotina.', 0],
    ]),
  },
];
