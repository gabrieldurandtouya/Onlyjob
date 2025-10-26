const db = require('../config/db');

exports.create = async (company) => {
  const description = company.description || 'No description provided.';
  const localisation = company.localisation || 'Location not specified.';
  await db.query(
    'INSERT INTO Company (Name, Email, Password, Description, Localisation) VALUES (?, ?, ?, ?, ?)',
    [company.company_name, company.email, company.password, description, localisation]
  );
};

exports.findByEmail = async (email) => {
  const [rows] = await db.query('SELECT * FROM Company WHERE Email = ?', [email]);
  return rows[0];
};

exports.findById = async (id) => {
  const [rows] = await db.query('SELECT * FROM Company WHERE Id_Company = ?', [id]);
  return rows[0];
};

exports.update = async (id, company) => {
    await db.query(
      'UPDATE Company SET Name = ?, Email = ? WHERE Id_Company = ?',
      [company.company_name, company.email, id]
    );
};

exports.delete = async (id) => {
    await db.query('DELETE FROM Company WHERE Id_Company = ?', [id]);
};