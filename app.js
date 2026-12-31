const companyData = {
  company: "Tarangini Packaging Private Limited",
  filings: [
    {id:"S1001",form:"Incorporation",filed:"2016-07-11",financial_year:null,directors:["Meera Joshi","Arvind Rao"],capital_inr:100000},
    {id:"S1014",form:"Accounts",filed:"2017-10-28",financial_year:"2016-17",unit:"rupees",revenue:1840000,profit:-310000},
    {id:"S1015",form:"Annual return",filed:"2017-11-26",financial_year:"2016-17",shareholders:2},
    {id:"S1042",form:"Accounts",filed:"2018-10-30",financial_year:"2017-18",unit:"lakhs",revenue:96.4,profit:4.1},
    {id:"S1043",form:"Annual return",filed:"2018-11-29",financial_year:"2017-18",shareholders:2},
    {id:"S1077",form:"Share allotment",filed:"2019-02-15",financial_year:null,shares:15000,raised_inr:4500000},
    {id:"S1081",form:"Accounts",filed:"29/10/2019",financial_year:"2018-19",unit:"lakhs",revenue:214.7,profit:18.2},
    {id:"S1081",form:"Accounts",filed:"2019-10-29",financial_year:"2018-19",unit:"lakhs",revenue:214.7,profit:18.2},
    {id:"S1102",form:"Loan registered",filed:"2020-01-20",financial_year:null,lender:"Sample Bank",amount_inr:12000000},
    {id:"S1129",form:"Accounts",filed:"2021-01-12",financial_year:"2019-20",unit:"lakhs",revenue:198.3,profit:-22.6},
    {id:"S1130",form:"Director left",filed:"2020-12-02",financial_year:null,name:"Arvind Rao"},
    {id:"S1131",form:"Director joined",filed:"2020-12-02",financial_year:null,name:"Farah Khan"},
    {id:"S1166",form:"Accounts",filed:"2022-10-27",financial_year:"2021-22",unit:"lakhs",revenue:402.9,profit:31.5},
    {id:"S1171",form:"Accounts",filed:"2022-12-15",financial_year:"2021-22",unit:"lakhs",revenue:412.9,profit:29.8,note:"Revised"},
    {id:"S1190",form:"Loan repaid",filed:"2019-06-30",financial_year:null,lender:"Sample Bank",amount_inr:12000000},
    {id:"S1204",form:"Accounts",filed:"2023-10-29",financial_year:"2022-23",unit:"crores",revenue:6.38,profit:0.54},
    {id:"S1205",form:"Annual return",filed:"2023-11-28",financial_year:"2022-23",shareholders:5},
    {id:"S1239",form:"Accounts",filed:"2024-10-30",financial_year:"2023-24",unit:"lakhs",revenue:8.91,profit:0.77},
    {id:"S1266",form:"Accounts",filed:"2025-10-30",financial_year:"2024-25",unit:"lakhs",revenue:1124.6,profit:102.3}
  ]
};

const $ = id => document.getElementById(id);

const format = value =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2
  }).format(value);

function convertToLakhs(value, unit) {
  if (unit === "rupees") return value / 100000;
  if (unit === "crores") return value * 100;
  return value;
}

const filings = companyData.filings;

const financialYears = [
  ...new Set(
    filings
      .filter(f => f.financial_year)
      .map(f => f.financial_year)
  )
].sort();

function getAccount(year) {
  const records = filings.filter(
    f => f.form === "Accounts" && f.financial_year === year
  );

  return records.find(f => f.note === "Revised") ||
         records[records.length - 1];
}

const annualData = financialYears.map(year => {
  const record = getAccount(year);

  return {
    year,
    record,
    revenue: convertToLakhs(record.revenue, record.unit),
    profit: convertToLakhs(record.profit, record.unit)
  };
});

// Display filing details
function getDetails(f) {
  const details = [];

  if (f.directors)
    details.push("Directors: " + f.directors.join(", "));

  if (f.capital_inr !== undefined)
    details.push("Capital: ₹" + format(f.capital_inr));

  if (f.revenue !== undefined)
    details.push("Revenue: " + format(f.revenue) + " " + f.unit);

  if (f.profit !== undefined)
    details.push("Profit: " + format(f.profit) + " " + f.unit);

  if (f.shareholders !== undefined)
    details.push("Shareholders: " + f.shareholders);

  if (f.shares !== undefined)
    details.push("Shares: " + format(f.shares));

  if (f.raised_inr !== undefined)
    details.push("Amount raised: ₹" + format(f.raised_inr));

  if (f.amount_inr !== undefined)
    details.push("Amount: ₹" + format(f.amount_inr));

  if (f.lender)
    details.push("Lender: " + f.lender);

  if (f.name)
    details.push("Person: " + f.name);

  if (f.note)
    details.push(f.note);

  return details.join(" · ") || "No additional details";
}

// 1. Company information
$("companyName").textContent = companyData.company;

// 2. Dashboard cards
function displayMetrics() {
  const latest = annualData[annualData.length - 1];

  const cards = [
    {
      title: "Latest revenue",
      value: "₹" + format(latest.revenue) + " lakh",
      subtitle: "FY " + latest.year
    },
    {
      title: "Latest profit",
      value: "₹" + format(latest.profit) + " lakh",
      subtitle: "FY " + latest.year
    },
    {
      title: "Financial years",
      value: annualData.length,
      subtitle: "Available financial years"
    },
    {
      title: "Profitable years",
      value: annualData.filter(a => a.profit > 0).length +
        " of " + annualData.length,
      subtitle: "Based on supplied accounts"
    }
  ];

  $("metrics").innerHTML = cards.map(card => `
    <div class="metric">
      <div class="metric-label">${card.title}</div>
      <div class="metric-value">${card.value}</div>
      <div class="metric-sub">${card.subtitle}</div>
    </div>
  `).join("");
}

// 3. Company story
function displayStory() {
  const first = annualData[0];
  const latest = annualData[annualData.length - 1];

  $("companyStory").textContent =
    `Tarangini Packaging Private Limited was incorporated in July 2016.
    Its reported revenue increased from ₹${format(first.revenue)} lakh
    in FY ${first.year} to ₹${format(latest.revenue)} lakh
    in FY ${latest.year}. The company reported losses in FY 2016–17
    and FY 2019–20. Later available accounts show profits.
    Some financial records require further verification.`;

  const stories = [
    {
      title: "Early growth",
      text: "Revenue increased from ₹18.40 lakh in FY 2016–17 to ₹214.70 lakh in FY 2018–19."
    },
    {
      title: "A difficult year",
      text: "FY 2019–20 reported a loss of ₹22.60 lakh."
    },
    {
      title: "Latest performance",
      text: "FY 2024–25 reported revenue of ₹1,124.60 lakh and profit of ₹102.30 lakh."
    }
  ];

  $("storyCards").innerHTML = stories.map(s => `
    <div class="story-card">
      <strong>${s.title}</strong>
      ${s.text}
    </div>
  `).join("");
}

// 4. Revenue and profit chart
function displayChart() {
  if (typeof Chart === "undefined") {
    $("financeChart").parentElement.innerHTML =
      "Chart library unavailable. Check your internet connection.";
    return;
  }

  new Chart($("financeChart"), {
    type: "bar",

    data: {
      labels: annualData.map(a => a.year),

      datasets: [
        {
          label: "Revenue",
          data: annualData.map(a => a.revenue),
          backgroundColor: "#7657e8",
          borderRadius: 7
        },
        {
          label: "Profit",
          data: annualData.map(a => a.profit),
          backgroundColor: "#18a88c",
          borderRadius: 7
        }
      ]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      interaction: {
        mode: "index",
        intersect: false
      },

      plugins: {
        legend: {
          display: true,
          position: "bottom"
        },

        tooltip: {
          callbacks: {
            label: context =>
              context.dataset.label + ": ₹" +
              format(context.raw) + " lakh"
          }
        }
      },

      scales: {
        x: {
          grid: { display: false }
        },

        y: {
          beginAtZero: true
        }
      }
    }
  });
}

// 5. Interactive financial timeline
function displayTimeline() {
  $("timeline").innerHTML = annualData.map(a => `
    <button class="year" data-year="${a.year}">
      <strong>${a.year}</strong>
      <small>
        ${a.profit < 0 ? "Reported loss" : "Reported profit"}<br>
        Revenue: ₹${format(a.revenue)}L<br>
        Profit: ₹${format(a.profit)}L
      </small>
    </button>
  `).join("");

  document.querySelectorAll(".year").forEach(button => {
    button.addEventListener("click", () => {
      showYear(button.dataset.year);
    });
  });

  showYear(financialYears[0]);
}

function showYear(year) {
  const item = annualData.find(a => a.year === year);

  document.querySelectorAll(".year").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.year === year
    );
  });

  $("yearDetail").innerHTML = `
    <strong>Financial year ${year}</strong><br>
    Revenue: ₹${format(item.revenue)} lakh<br>
    Profit: ₹${format(item.profit)} lakh<br>
    Filing ID: ${item.record.id}<br>
    Filed on: ${item.record.filed}
    ${item.record.note ? "<br>Status: Revised filing" : ""}
  `;
}

// 6. Important company events
function displayEvents() {
  const events = filings.filter(
    f => !f.financial_year && f.form !== "Accounts"
  );

  $("events").innerHTML = events.map(f => `
    <div class="event">
      <strong>${f.form} · ${f.filed}</strong>
      <small>${getDetails(f)} · ${f.id}</small>
    </div>
  `).join("");
}

// 7. Data quality checks
function displayWarnings() {
  const warnings = [
    {
      level: "high",
      title: "Duplicate filing ID",
      text: "S1081 appears twice for FY 2018–19 with the same financial figures and date in two formats."
    },
    {
      level: "high",
      title: "Revised accounts",
      text: "S1166 and S1171 show different revenue and profit figures. S1171 is marked as Revised."
    },
    {
      level: "high",
      title: "Loan date mismatch",
      text: "The repayment dated 30 June 2019 is earlier than the loan registration dated 20 January 2020. Verify both records."
    },
    {
      level: "high",
      title: "Unusual revenue movement",
      text: "Revenue changes from ₹638 lakh in FY 2022–23 to ₹8.91 lakh in FY 2023–24 and then ₹1,124.6 lakh in FY 2024–25."
    },
    {
      level: "",
      title: "Missing financial year",
      text: "No FY 2020–21 accounts record is included in the supplied data."
    },
    {
      level: "",
      title: "Shareholder count changed",
      text: "Annual returns show 2 shareholders in earlier years and 5 in FY 2022–23."
    }
  ];

  $("warningCount").textContent =
    warnings.length + " checks to review";

  $("warnings").innerHTML = warnings.map(w => `
    <div class="warning ${w.level}">
      <strong>⚠ ${w.title}</strong>
      <p>${w.text}</p>
    </div>
  `).join("");
}

// 8. Filing search and filters
function setupFilters() {
  const typeFilter = $("typeFilter");
  const yearFilter = $("yearFilter");

  [...new Set(filings.map(f => f.form))].sort().forEach(type => {
    typeFilter.add(new Option(type, type));
  });

  financialYears.forEach(year => {
    yearFilter.add(new Option(year, year));
  });

  $("searchInput").addEventListener("input", displayFilings);
  typeFilter.addEventListener("change", displayFilings);
  yearFilter.addEventListener("change", displayFilings);

  $("resetBtn").addEventListener("click", () => {
    $("searchInput").value = "";
    typeFilter.value = "all";
    yearFilter.value = "all";
    displayFilings();
  });

  displayFilings();
}

let filteredFilings = [...filings];

function displayFilings() {
  const query = $("searchInput").value.toLowerCase().trim();
  const type = $("typeFilter").value;
  const year = $("yearFilter").value;

  filteredFilings = filings.filter(f => {
    const matchesType = type === "all" || f.form === type;
    const matchesYear = year === "all" || f.financial_year === year;
    const matchesSearch = JSON.stringify(f).toLowerCase().includes(query);

    return matchesType && matchesYear && matchesSearch;
  });

  $("filingTable").innerHTML = filteredFilings.map(f => `
    <tr>
      <td>${f.id}</td>
      <td>${f.form}</td>
      <td>${f.filed}</td>
      <td>${f.financial_year || "—"}</td>
      <td>${getDetails(f)}</td>
    </tr>
  `).join("");

  $("emptyMessage").hidden = filteredFilings.length !== 0;

  $("resultCount").textContent =
    `Showing ${filteredFilings.length} of ${filings.length} records`;
}

// 9. Export currently filtered filings
$("exportBtn").addEventListener("click", () => {
  const headers = [
    "Filing ID",
    "Filing Type",
    "Filed Date",
    "Financial Year",
    "Details"
  ];

  const rows = filteredFilings.map(f => [
    f.id,
    f.form,
    f.filed,
    f.financial_year || "",
    getDetails(f)
  ]);

  const csv = [
    headers,
    ...rows
  ].map(row =>
    row.map(value =>
      '"' + String(value).replace(/"/g, '""') + '"'
    ).join(",")
  ).join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "FileSure-Filing-Register.csv";
  link.click();

  URL.revokeObjectURL(url);
});

// 10. Dark and light mode
$("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  $("themeBtn").textContent =
    document.body.classList.contains("dark")
      ? "☀ Light mode"
      : "🌙 Dark mode";
});

// Start the application
displayMetrics();
displayStory();
displayChart();
displayTimeline();
displayEvents();
displayWarnings();
setupFilters();