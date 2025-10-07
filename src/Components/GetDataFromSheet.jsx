import axios from "axios";

export async function fetchPortfolioJSON() {
    // const SPREADSHEET_ID = "16NKojhDSbh_9I92WndwQH2j-sG5YW4T-qXNHtddlZvg";
    // const SHEET_NAME = "PortfolioData";
    // const API_KEY = "AIzaSyBwMUYN2wJMytWsKjQ7BJAdI6SO0OksRD0";
  const SPREADSHEET_ID = import.meta.env.VITE_SPREADSHEET_ID;
  const API_KEY = import.meta.env.VITE_API_KEY;
  const SHEET_NAME = import.meta.env.VITE_SHEET_NAME;

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${SHEET_NAME}?key=${API_KEY}`;
  
  const res = await axios.get(url);
  const rows = res.data.values;
  const headers = rows[0];
  const dataRows = rows.slice(1);

  const allData = dataRows.map(row => {
    let obj = {};
    headers.forEach((header, i) => obj[header] = row[i] || "");
    return obj;
  });

  const base = allData[0];

  const groupByPrefix = (prefix) => {
    const grouped = [];
    allData.forEach(row => {
      const entry = {};
      let hasData = false;
      for (const key in row) {
        if (key.startsWith(prefix + "__")) {
          const field = key.split("__")[1];
          const value = row[key];
          if (value && value.trim() !== "") {
            entry[field] = value;
            hasData = true;
          }
        }
      }
      if (hasData) grouped.push(entry);
    });
    return grouped;
  };

  const collectColumnValues = (columnName) => {
    const values = [];
    allData.forEach(row => {
      if (row[columnName] && row[columnName].trim() !== "") {
        row[columnName].split(",").forEach(item => {
          const clean = item.trim();
          if (clean && !values.includes(clean)) values.push(clean);
        });
      }
    });
    return values;
  };

  return {
    name: base.name,
    frontimagepath: base.frontimagepath,
    oneline: base.oneline,
    cvlink: base.cvlink,
    bgimagepath: base.bgimagepath,
    about_oneliner: base.about_oneliner,
    email: base.email,
    phone: base.phone,
    address: base.address,
    bday: base.bday,
    degree: base.degree,
    designation: base.designation,
    freelance: base.freelance,
    description: base.description,
    education: groupByPrefix("education"),
    experience: groupByPrefix("experience"),
    Tech_stacks: groupByPrefix("Tech_stacks"),
    projects: groupByPrefix("projects"),
    sociallinks: groupByPrefix("sociallinks"),
    skills: collectColumnValues("skills"),
    hobbies: collectColumnValues("hobbies"),
  };
}
