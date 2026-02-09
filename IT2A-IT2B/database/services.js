async function getUserData(connection, email) {
  const [results] = await connection.query(
    `SELECT * FROM user WHERE email = "${email}"`,
  );
  return results;
}

async function insertIntoUserDatabase(connection, email, password) {
  const query = "INSERT INTO user (email, password) VALUES (?, ?)";
  return await connection.execute(query, [email, password]);
}
module.exports = { getUserData, insertIntoUserDatabase };
