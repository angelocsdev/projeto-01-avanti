const btnMenus = document.querySelectorAll(".btn-menu");

btnMenus.forEach((btn) => {
  btn.addEventListener("click", () => {
    const categoria = btn.nextElementSibling; // usado para ter listas individuais e melhorar a escalabilidade do site, isso basicamente pega a lista nao ordenada que está abaixo de cada botão podendo alterar o conteúdo de cada um conforme necessário
    const ativo = btn.classList.contains("ativo");

    document.querySelectorAll(".btn-menu").forEach((btnRemove) => btnRemove.classList.remove("ativo"));
    document.querySelectorAll(".categoria").forEach((categorias) => (categorias.style.display = "none"));

    if (!ativo) {
      btn.classList.add("ativo");
      categoria.style.display = "flex";
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const listContainer = document.getElementById("departamentos-list");
  const dropdownContainer = document.getElementById("departamentos");
  const wrapper = document.querySelector(".categorias");

  if (!listContainer || !dropdownContainer || !wrapper) {
    console.error("containers de departamentos não encontrados");
    return;
  }

  const departamentosData = [
    {
      name: "Departamento",
      columns: [
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"]
      ],
      imgLink: "https://www.nike.com.br/air-max-1-86-027221.html?cor=51",
      imgTitleLines: ["Confira os","Produtos"],
      imgSubtitleLines: ["Que acabaram","De chegar"],
      imgButtonText: "VER TODOS"
    },
    {
      name: "Departamento",
      columns: [
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"]
      ],
      imgLink: "https://www.nike.com.br/air-max-1-86-027221.html?cor=51",
      imgTitleLines: ["Confira os","Produtos"],
      imgSubtitleLines: ["Que acabaram","De chegar"],
      imgButtonText: "VER TODOS"
    },
    {
      name: "Departamento",
      columns: [
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"]
      ],
      imgLink: "https://www.nike.com.br/air-max-1-86-027221.html?cor=51",
      imgTitleLines: ["Confira os","Produtos"],
      imgSubtitleLines: ["Que acabaram","De chegar"],
      imgButtonText: "VER TODOS"
    },
    {
      name: "Departamento",
      columns: [
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"]
      ],
      imgLink: "https://www.nike.com.br/air-max-1-86-027221.html?cor=51",
      imgTitleLines: ["Confira os","Produtos"],
      imgSubtitleLines: ["Que acabaram","De chegar"],
      imgButtonText: "VER TODOS"
    },
    {
      name: "Departamento",
      columns: [
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"]
      ],
      imgLink: "https://www.nike.com.br/air-max-1-86-027221.html?cor=51",
      imgTitleLines: ["Confira os","Produtos"],
      imgSubtitleLines: ["Que acabaram","De chegar"],
      imgButtonText: "VER TODOS"
    },
    {
      name: "Departamento",
      columns: [
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"]
      ],
      imgLink: "https://www.nike.com.br/air-max-1-86-027221.html?cor=51",
      imgTitleLines: ["Confira os","Produtos"],
      imgSubtitleLines: ["Que acabaram","De chegar"],
      imgButtonText: "VER TODOS"
    },
    {
      name: "Departamento",
      columns: [
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"]
      ],
      imgLink: "https://www.nike.com.br/air-max-1-86-027221.html?cor=51",
      imgTitleLines: ["Confira os","Produtos"],
      imgSubtitleLines: ["Que acabaram","De chegar"],
      imgButtonText: "VER TODOS"
    },
    {
      name: "Departamento",
      columns: [
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"],
        ["Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria","Categoria"]
      ],
      imgLink: "https://www.nike.com.br/air-max-1-86-027221.html?cor=51",
      imgTitleLines: ["Confira os","Produtos"],
      imgSubtitleLines: ["Que acabaram","De chegar"],
      imgButtonText: "VER TODOS"
    },
  ];

  function createButton(dept, index) {
    const btn = document.createElement("button");
    btn.className = "btn-menu";
    btn.type = "button";
    btn.textContent = dept.name;
    btn.dataset.dept = String(index);
    return btn;
  }

  function createDropdown(dept, index) {
    const categoria = document.createElement("div");
    categoria.className = "categoria";
    categoria.dataset.dept = String(index);
    categoria.style.display = "none";

    const ulRoot = document.createElement("ul");
    const liRoot = document.createElement("li");

    const pDept = document.createElement("p");
    pDept.className = "p-departamento";
    const strong = document.createElement("strong");
    strong.textContent = dept.name;
    pDept.appendChild(strong);

    const categoriaLista = document.createElement("ul");
    categoriaLista.className = "categoria-lista";

    (dept.columns || []).forEach((col) => {
      const liCol = document.createElement("li");
      liCol.className = "categoria-items";
      (col || []).forEach((catItem) => {
        const ul = document.createElement("ul");
        const li = document.createElement("li");
        li.textContent = catItem;
        ul.appendChild(li);
        liCol.appendChild(ul);
      });
      categoriaLista.appendChild(liCol);
    });

    liRoot.appendChild(pDept);
    liRoot.appendChild(categoriaLista);
    ulRoot.appendChild(liRoot);
    categoria.appendChild(ulRoot);

    const imgMenu = document.createElement("div");
    imgMenu.className = "img-menu";
    const h2 = document.createElement("h2");
    const span = document.createElement("span");
    span.className = "lighter-font-weight";
    span.innerHTML = (dept.imgTitleLines || []).join("<br>");
    h2.appendChild(span);
    h2.appendChild(document.createElement("br"));
    h2.appendChild(document.createTextNode((dept.imgSubtitleLines || []).join("\n")));
    imgMenu.appendChild(h2);

    const btnVer = document.createElement("button");
    const p = document.createElement("p");
    const a = document.createElement("a");
    a.href = dept.imgLink || "#";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.style.color = "white";
    a.textContent = dept.imgButtonText || "VER TODOS";
    p.appendChild(a);
    btnVer.appendChild(p);
    imgMenu.appendChild(btnVer);

    categoria.appendChild(imgMenu);

    return categoria;
  }

  function render() {
    listContainer.innerHTML = "";
    dropdownContainer.innerHTML = "";

    departamentosData.forEach((dept, i) => {
      const btn = createButton(dept, i);
      const drop = createDropdown(dept, i);
      listContainer.appendChild(btn);
      dropdownContainer.appendChild(drop);
    });
  }

  render();

  // Delegação de evento: clique nos botões renderizados
  wrapper.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-menu");
    if (!btn) return;

    const idx = btn.dataset.dept;
    const targetDrop = dropdownContainer.querySelector(`.categoria[data-dept="${idx}"]`);
    const isActive = btn.classList.contains("ativo");

    // fecha todos
    listContainer.querySelectorAll(".btn-menu").forEach((b) => b.classList.remove("ativo"));
    dropdownContainer.querySelectorAll(".categoria").forEach((c) => (c.style.display = "none"));

    if (!isActive && targetDrop) {
      btn.classList.add("ativo");
      targetDrop.style.display = "flex";
    }
  });

  // opcional: fechar ao clicar fora
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".categorias")) {
      listContainer.querySelectorAll(".btn-menu").forEach((b) => b.classList.remove("ativo"));
      dropdownContainer.querySelectorAll(".categoria").forEach((c) => (c.style.display = "none"));
    }
  });
});
