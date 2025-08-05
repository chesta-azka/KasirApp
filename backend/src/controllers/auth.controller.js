// Kita simpan data user di sini untuk sementara (seharusnya di database)
const users = [
  { id: 1, username: 'chesta', password: 'password123', fullName: 'Chesta Nihh booss' },
  { id: 2, username: 'azhar', password: 'password456', fullName: 'Azhar aja' }
];

exports.login = (req, res) => {
  // Ambil username dan password dari body request
  const { username, password } = req.body;

  // Cek apakah username dan password dikirim
  if (!username || !password) {
    return res.status(400).send({ message: 'Username dan password tidak boleh kosong!' });
  }

  // Cari user di dalam "database" kita
  const user = users.find(u => u.username === username);

  // Jika user tidak ditemukan atau password salah
  if (!user || user.password !== password) {
    return res.status(401).send({ message: 'Username atau password salah!' });
  }

  // Jika berhasil login
  res.status(200).send({
    message: 'Login berhasil!',
    data: {
      id: user.id,
      username: user.username,
      fullName: user.fullName
    }
  });
};