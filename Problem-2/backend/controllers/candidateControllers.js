const model = require("../models/candidateModel");

exports.getCandidates = async (req, res) => {
  try {
    const result = await model.getAll();

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

exports.getCandidate = async (req, res) => {
  try {
    const result = await model.getById(req.params.id);

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Candidate not found",
      });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

exports.addCandidate = async (req, res) => {
  try {
    const { name, age, email } = req.body;

    if (!name || !age || !email) {
      return res.status(400).json({
        error: "name, age, email required",
      });
    }

    await model.create(req.body);

    res.json({
      message: "Candidate added",
    });
  } catch (err) {

    res.status(500).json({
      error: err.message,
    });
  }
};

exports.updateCandidate = async (req, res) => {
  try {
    await model.update(req.params.id, req.body);

    res.json({
      message: "Candidate updated",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

exports.deleteCandidate = async (req, res) => {
  try {
    await model.delete(req.params.id);
    res.json({
      message: "Candidate deleted",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};
