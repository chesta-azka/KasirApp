const supabase = require('../config/supabase.config'); // Impor koneksi supabase
const bcrypt = require('bcrypt'); // Kita perlu bcrypt untuk membandingkan hash

exports.login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send({ message: 'Username dan password tidak boleh kosong!' });
  }

  try {
    // --- INI BAGIAN YANG BERUBAH ---
    // Mencari user di database Supabase berdasarkan username
    const { data: user, error: fetchError } = await supabase
      .from('users') // dari tabel 'users'
      .select('*') // ambil semua kolom
      .eq('username', username) // yang username-nya sama dengan input
      .single(); // kita hanya mengharapkan satu hasil

    // Jika user tidak ditemukan atau ada error saat query
    if (fetchError && fetchError.message !== 'JSON object requested, multiple (or no) rows returned') {
        // melempar error jika bukan karena user tidak ditemukan
        throw fetchError;
    }
      
    if (!user) {
      return res.status(401).send({ message: 'Username atau password salah!' });
    }

    // Membandingkan password yang diinput dengan hash di database
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).send({ message: 'Username atau password salah!' });
    }
    // --- AKHIR BAGIAN YANG BERUBAH ---

    // Jika login berhasil, kirim data user (tanpa password)
    res.status(200).send({
      message: 'Login berhasil!',
      data: {
        id: user.id,
        username: user.username,
        fullName: user.full_name
      }
    });

  } catch (error) {
    console.error('Error saat login:', error.message);
    res.status(500).send({ message: 'Terjadi kesalahan pada server.' });
  }
};