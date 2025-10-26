const db = require('../config/db');

exports.create = async (user) => {
  const [roleRows] = await db.query('SELECT Id_Role FROM Roles WHERE User_role = ?', [user.role]);
  if (!roleRows.length) throw new Error(`Rôle inconnu : ${user.role}`);
  const roleId = roleRows[0].Id_Role;

  await db.query(
    'INSERT INTO Users (First_name, Last_name, Email, Password, Role, Age, Mobile) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [user.first_name, user.last_name, user.email, user.password, roleId, user.age || null, user.mobile || null]
  );
};

exports.findByEmail = async (email) => {
  const [rows] = await db.query('SELECT * FROM Users WHERE Email = ?', [email]);
  return rows[0];
};

exports.findById = async (id) => {
  const [rows] = await db.query('SELECT * FROM Users WHERE Id_User = ?', [id]);
  return rows[0];
};

exports.update = async (id, user) => {
  await db.query(
    'UPDATE Users SET First_name = ?, Last_name = ?, Email = ?, Age = ?, Mobile = ? WHERE Id_User = ?',
    [user.first_name, user.last_name, user.email, user.age || null, user.mobile || null, id]
  );
};

exports.delete = async (id) => {
  await db.query('DELETE FROM Users WHERE Id_User = ?', [id]);
};
