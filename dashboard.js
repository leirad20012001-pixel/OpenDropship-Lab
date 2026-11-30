
document.addEventListener("DOMContentLoaded", () => {
  // ELEMENTOS PRINCIPALES
  const sidebar = document.querySelector(".sidebar");
  const menuToggle = document.querySelector(".menu-toggle");
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll(".page-section");
  const pageTitle = document.querySelector(".topbar h1");

  // TÍTULOS DE LAS SECCIONES
  const pageTitles = {
    overview: "Overview",
    research: "Product Research",
    calculators: "Calculators",
    resources: "Resources"
  };

  // NAVEGACIÓN DEL PANEL
  function openPage(pageName) {
    const targetSection = document.getElementById(pageName);

    if (!targetSection) return;

    sections.forEach(section => {
      section.classList.remove("active");
    });

    navItems.forEach(item => {
      item.classList.remove("active");
    });

    targetSection.classList.add("active");

    const activeButton = document.querySelector(
      `.nav-item[data-page="${pageName}"]`
    );

    if (activeButton) {
      activeButton.classList.add("active");
    }

    if (pageTitle) {
      pageTitle.textContent = pageTitles[pageName] || "Workspace";
    }

    sidebar?.classList.remove("open");

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }

  navItems.forEach(button => {
    button.addEventListener("click", () => {
      const pageName = button.dataset.page;
      openPage(pageName);
    });
  });

  // BOTONES QUE ABREN OTRA SECCIÓN
  document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      openPage(button.dataset.open);
    });
  });

  // MENÚ PARA MÓVILES
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // CALCULADORA DE BENEFICIOS
  const profitForm = document.getElementById("profit-form");

  if (profitForm) {
    profitForm.addEventListener("submit", event => {
      event.preventDefault();

      const sellingPrice = Number(
        document.getElementById("selling-price")?.value
      );

      const productCost = Number(
        document.getElementById("product-cost")?.value
      );

      const shippingCost = Number(
        document.getElementById("shipping-cost")?.value
      );

      const fees = Number(
        document.getElementById("fees")?.value
      );

      const values = [
        sellingPrice,
        productCost,
        shippingCost,
        fees
      ];

      if (
        values.some(value => !Number.isFinite(value) || value < 0) ||
        sellingPrice <= 0
      ) {
        alert("Please enter a valid selling price and non-negative costs.");
        return;
      }

      const totalCosts = productCost + shippingCost + fees;
      const netProfit = sellingPrice - totalCosts;
      const profitMargin = (netProfit / sellingPrice) * 100;

      const totalCostsElement = document.getElementById("total-costs");
      const netProfitElement = document.getElementById("net-profit");
      const profitMarginElement = document.getElementById("profit-margin");

      const money = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
      });

      if (totalCostsElement) {
        totalCostsElement.textContent = money.format(totalCosts);
      }

      if (netProfitElement) {
        netProfitElement.textContent = money.format(netProfit);
        netProfitElement.style.color =
          netProfit >= 0 ? "#7ee5b1" : "#ff8585";
      }

      if (profitMarginElement) {
        profitMarginElement.textContent =
          `${profitMargin.toFixed(2)}%`;
        profitMarginElement.style.color =
          profitMargin >= 0 ? "#7ee5b1" : "#ff8585";
      }
    });
  }

  // AÑO ACTUAL, SI EXISTE EL ELEMENTO
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
