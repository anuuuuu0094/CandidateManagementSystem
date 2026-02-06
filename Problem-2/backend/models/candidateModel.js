const pool = require("../config/db");

const getAll = async () => {
  return await pool.query("SELECT * FROM candidates");
};

const getById = async (id) => {
  return await pool.query("SELECT * FROM candidates WHERE id = $1", [id]);
};

const create = async (data) => {
  let {
    name,
    age,
    email,
    phone,
    skills,
    experience,
    applied_position,
    status,
  } = data;

 if(!status){
   status = "Applied";
}

  return await pool.query(
    `INSERT INTO candidates
(name, age, email, phone, skills, experience, applied_position, status)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,

    [name, age, email, phone, skills, experience, applied_position, status],
  );
};

const update = async (id, data) => {
  const {
    name,
    age,
    email,
    phone,
    skills,
    experience,
    applied_position,
    status,
  } = data;

  return await pool.query(
    `UPDATE candidates SET
name=$1, age=$2, email=$3, phone=$4,
skills=$5, experience=$6,
applied_position=$7, status=$8
WHERE id=$9`,

    [name, age, email, phone, skills, experience, applied_position, status, id],
  );
};

const deleteCandidate = async (id) => {
  return await pool.query("DELETE FROM candidates WHERE id=$1", [id]);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  deleteCandidate,
};
