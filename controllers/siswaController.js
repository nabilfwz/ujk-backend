const db = require("../db.js");

exports.createSiswa = (req, res) => {
  const { kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa } =
    req.body;

  db.query(
    "INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa) VALUES (?, ?, ?, ?, ?)",
    [kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        message: "Data siswa berhasil ditambahkan",
        id: result.insertId,
      });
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
  const { kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa } =
    req.body;

  db.query(
    "UPDATE siswa SET kode_siswa = ?, nama_siswa = ?, alamat_siswa = ?, tgl_siswa = ?, jurusan_siswa = ? WHERE id = ?",
    [kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Data siswa tidak ditemukan" });
      }
      res.json({ message: "Data siswa berhasil diupdate" });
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
