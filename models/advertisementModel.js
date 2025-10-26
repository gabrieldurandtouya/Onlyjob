const db = require('../config/db');

exports.getAll = async () => {
    const query = `
    SELECT 
      ad.Title, 
      ad.Description, 
      ad.Localisation,
      ad.Information,
      ad.Salary, 
      ad.Contract_type, 
      ad.Creation_date,
      co.Name AS company_name 
    FROM Advertisement AS ad
    JOIN Company AS co ON ad.Id_Company = co.Id_Company
    ORDER BY ad.Creation_date DESC;
  `;
    const [rows] = await db.query(query);
    return rows;
};