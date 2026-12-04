document.addEventListener("DOMContentLoaded", () => {
  // 1. Atualiza o ano atual no rodapé
  const anoEl = document.getElementById("ano-atual");
  if (anoEl) {
    anoEl.textContent = new Date().getFullYear();
  }

  // 2. Renderiza "Os 7 Valores"
  const valoresData = [
    {
      numero: "01",
      titulo: "Presença de Deus",
      descricao:
        "Buscamos uma vida de intimidade genuína com o Espírito Santo, priorizando a adoração e a oração acima de tudo."
    },
    {
      numero: "02",
      titulo: "Centralidade da Palavra",
      descricao:
        "As Escrituras Sagradas são a nossa regra infalível de fé, prática, ensino e transformação de caráter."
    },
    {
      numero: "03",
      titulo: "Família como Projeto de Deus",
      descricao:
        "Investimos na restauração, unidade e fortalecimento dos lares como base saudável da igreja e da sociedade."
    },
    {
      numero: "04",
      titulo: "Comunhão e Pertencimento",
      descricao:
        "Caminhamos juntos em amor através das redes e células, garantindo que ninguém caminhe sozinho."
    },
    {
      numero: "05",
      titulo: "Acolhimento e Inclusão",
      descricao:
        "Recebemos cada pessoa com graça, incluindo atenção dedicada às crianças atípicas e suas famílias."
    },
    {
      numero: "06",
      titulo: "Formação de Discípulos",
      descricao:
        "Cremos no discipulado intencional que capacita cada membro a servir e liderar com excelência."
    },
    {
      numero: "07",
      titulo: "Serviço Além do Templo",
      descricao:
        "Levamos o evangelho de forma prática à cidade por meio da compaixão, ação social e missões."
    }
  ];

  const valoresLista = document.getElementById("valores-lista");
  if (valoresLista) {
    valoresLista.innerHTML = valoresData
      .map(
        (valor) => `
        <article class="card">
          <span class="lider-cargo">Valor ${valor.numero}</span>
          <h3>${valor.titulo}</h3>
          <p>${valor.descricao}</p>
        </article>
      `
      )
      .join("");
  }

  // 3. Dados e abas do FAQ
  const faqData = {
    apostolos: [
      {
        pergunta: "O que são os Apóstolos Fundacionais na visão da Igreja da Família?",
        resposta:
          "Referem-se ao fundamento bíblico estabelecido por Cristo e pelos apóstolos na Palavra (Efésios 2:20), sobre o qual toda a doutrina e prática da igreja local são edificadas."
      },
      {
        pergunta: "Como a visão apostólica se aplica hoje na igreja?",
        resposta:
          "Expressa-se no envio, na plantação de novas frentes, no cuidado com líderes e na preservação da sã doutrina centrada em Jesus."
      }
    ],
    episcopado: [
      {
        pergunta: "Como funciona o governo pastoral e o episcopado?",
        resposta:
          "A liderança é exercida com responsabilidade espiritual, prestação de contas, pastoreio próximo e formação contínua de presbíteros, diáconos e líderes de célula."
      },
      {
        pergunta: "Qual o papel dos pastores na condução das famílias?",
        resposta:
          "Aconselhar, ensinar as Escrituras e acompanhar cada etapa da vida cristã, promovendo saúde espiritual e emocional nos lares."
      }
    ],
    comunhao: [
      {
        pergunta: "Como posso participar de uma célula ou ministério?",
        resposta:
          "Basta procurar a equipe de recepção ao final de qualquer celebração ou entrar em contato conosco para ser conectado à célula mais próxima da sua casa."
      },
      {
        pergunta: "Como funciona o núcleo de inclusão infantil?",
        resposta:
          "Durante todos os cultos de celebração, contamos com equipe preparada e ambiente adaptado para acolher crianças atípicas com segurança e carinho."
      }
    ]
  };

  const faqLista = document.getElementById("faq-lista");
  const tabBtns = document.querySelectorAll(".tab-btn[data-tab]");

  function renderFaq(categoria) {
    if (!faqLista) return;
    const itens = faqData[categoria] || [];
    faqLista.innerHTML = itens
      .map(
        (item) => `
        <article class="card">
          <h3>${item.pergunta}</h3>
          <p>${item.resposta}</p>
        </article>
      `
      )
      .join("");
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderFaq(btn.dataset.tab);
    });
  });

  renderFaq("apostolos");

  // 4. Botão de copiar chave Pix na seção Ofertas
  const btnCopiarPix = document.getElementById("btn-copiar-pix");
  const chavePixEl = document.getElementById("chave-pix");

  if (btnCopiarPix && chavePixEl) {
    btnCopiarPix.addEventListener("click", async () => {
      const texto = chavePixEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(texto);
        const original = btnCopiarPix.textContent;
        btnCopiarPix.textContent = "Chave Pix copiada!";
        setTimeout(() => {
          btnCopiarPix.textContent = original;
        }, 2200);
      } catch {
        btnCopiarPix.textContent = "Selecione e copie a chave acima";
      }
    });
  }
});