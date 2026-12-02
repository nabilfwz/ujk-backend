const db = require("../db.js");

exports.createSiswa = (req, res) => {
  const { kode_siswa, nama, alamat, tgl_lahir, jurusan } = req.body;

  db.query(
    "SELECT id FROM siswa WHERE kode_siswa = ?",
    [kode_siswa],
    (checkErr, existing) => {
      if (checkErr) return res.status(500).json({ error: checkErr.message });
      if (existing.length > 0) {
        return res.status(409).json({ message: "Kode siswa sudah digunakan" });
      }

      db.query(
        "INSERT INTO siswa (kode_siswa, nama, alamat, tgl_lahir, jurusan) VALUES (?, ?, ?, ?, ?)",
        [kode_siswa, nama, alamat, tgl_lahir, jurusan],
        (err, result) => {
          if (err) {
            if (err.code === "ER_DUP_ENTRY") {
              return res
                .status(409)
                .json({ message: "Kode siswa sudah digunakan" });
            }
            return res.status(500).json({ error: err.message });
          }
          res.json({
            message: "Data siswa berhasil ditambahkan",
            id: result.insertId,
          });
        },
      );
    },
  );
};

exports.getAllSiswa = (req, res) => {
  db.query("SELECT * FROM siswa", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

exports.getSiswaById = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM siswa WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) {
      return res.status(404).json({ message: "Data siswa tidak ditemukan" });
    }
    res.json(result);
  });
};

exports.updateSiswa = (req, res) => {
  const { id } = req.params;
  const { kode_siswa, nama, alamat, tgl_lahir, jurusan } = req.body;

  db.query(
    "SELECT id FROM siswa WHERE kode_siswa = ? AND id != ?",
    [kode_siswa, id],
    (checkErr, existing) => {
      if (checkErr) return res.status(500).json({ error: checkErr.message });
      if (existing.length > 0) {
        return res
          .status(409)
          .json({ message: "Kode siswa sudah digunakan oleh siswa lain" });
      }

      db.query(
        "UPDATE siswa SET kode_siswa = ?, nama = ?, alamat = ?, tgl_lahir = ?, jurusan = ? WHERE id = ?",
        [kode_siswa, nama, alamat, tgl_lahir, jurusan, id],
        (err, result) => {
          if (err) {
            if (err.code === "ER_DUP_ENTRY") {
              return res
                .status(409)
                .json({ message: "Kode siswa sudah digunakan oleh siswa lain" });
            }
            return res.status(500).json({ error: err.message });
          }
          if (result.affectedRows === 0) {
            return res
              .status(404)
              .json({ message: "Data siswa tidak ditemukan" });
          }
          res.json({ message: "Data siswa berhasil diupdate" });
        },
      );
    },
  );
};

exports.deleteSiswa = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM siswa WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data siswa tidak ditemukan" });
    }
    res.json({ message: "Data siswa berhasil dihapus" });
  });
};
