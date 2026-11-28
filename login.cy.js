
describe('OrangeHRM Login Testing', () => {

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });
  
  it('TC01 - Login dengan username dan password valid', () => {

    // Step 1: Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Step 2: Mengisi username
    cy.get('input[name="username"]').type('Admin');

    // Step 3: Mengisi password
    cy.get('input[name="password"]').type('admin123');

    // Step 4: Klik tombol login
    cy.get('button.orangehrm-login-button').click();

    // Step 5: Memastikan URL mengarah ke Dashboard
    cy.url().should('include', '/dashboard/index');

    // Step 6: Memastikan tulisan Dashboard terlihat
    cy.contains('Dashboard').should('be.visible');

  });
 // =========================
  // TC02 - Username Tidak Valid
  // =========================
  it('TC02 - Login menggunakan username tidak valid', () => {
    

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    cy.get('input[name="username"]').type('Indy123');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button.orangehrm-login-button').click();

    cy.get('body').then(($body) => {
    cy.log($body.text());
   });

  });
    // TC03 - Login dengan password tidak valid
  it('TC03 - Login menggunakan password tidak valid', () => {

   cy.clearCookies();
   cy.clearLocalStorage();
    // Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Mengisi username yang benar
    cy.get('input[name="username"]').type('Admin');

    // Mengisi password yang salah
    cy.get('input[name="password"]').type('password123');

    // Klik tombol login
    cy.get('button.orangehrm-login-button').click();

    // Memastikan pesan error muncul
    cy.contains('Invalid credentials').should('be.visible');

  });
    // TC04 - Login dengan username dan password tidak valid
  it('TC04 - Login menggunakan username dan password tidak valid', () => {

    // Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Mengisi username yang salah
    cy.get('input[name="username"]').type('User123');

    // Mengisi password yang salah
    cy.get('input[name="password"]').type('Password123');

    // Klik tombol login
    cy.get('button.orangehrm-login-button').click();

    // Memastikan pesan error muncul
    cy.contains('Invalid credentials').should('be.visible');

  });

  // TC05 - Login dengan username dan password kosong
  it('TC05 - Login tanpa mengisi username dan password', () => {

    // Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Klik tombol login tanpa mengisi data
    cy.get('button.orangehrm-login-button').click();

    // Memastikan pesan Required muncul
    cy.contains('Required').should('be.visible');

  });

  // TC06 - Login tanpa mengisi username
  it('TC06 - Login tanpa mengisi username', () => {

    // Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Mengisi password
    cy.get('input[name="password"]').type('admin123');

    // Klik tombol login
    cy.get('button.orangehrm-login-button').click();

    // Memastikan validasi Required muncul pada username
    cy.get('input[name="username"]')
      .parent()
      .parent()
      .contains('Required')
      .should('be.visible');

  });

  // TC07 - Login tanpa mengisi password
  it('TC07 - Login tanpa mengisi password', () => {

    // Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Mengisi username
    cy.get('input[name="username"]').type('Admin');

    // Klik tombol login tanpa mengisi password
    cy.get('button.orangehrm-login-button').click();

    // Memastikan validasi Required muncul pada password
    cy.get('input[name="password"]')
      .parent()
      .parent()
      .contains('Required')
      .should('be.visible');

  });

  // TC08 - Memastikan karakter password tersembunyi
  it('TC08 - Memastikan karakter password tersembunyi', () => {

    // Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Mengisi password
    cy.get('input[name="password"]').type('admin123');

    // Memastikan tipe input password adalah password
    cy.get('input[name="password"]')
      .should('have.attr', 'type', 'password');

  });

  // TC09 - Login menggunakan username huruf kecil
  it('TC09 - Login menggunakan username huruf kecil', () => {

    // Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Mengisi username dengan huruf kecil
    cy.get('input[name="username"]').type('admin');

    // Mengisi password
    cy.get('input[name="password"]').type('admin123');

    // Klik tombol login
    cy.get('button.orangehrm-login-button').click();

    // Memastikan pengguna tetap berada di halaman login
    cy.url().should('include', '/auth/login');

  });

  // TC10 - Login menggunakan password dengan huruf besar-kecil berbeda
  it('TC10 - Login menggunakan password dengan huruf besar-kecil berbeda', () => {

    // Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Mengisi username yang valid
    cy.get('input[name="username"]').type('Admin');

    // Mengisi password dengan huruf kapital yang berbeda
    cy.get('input[name="password"]').type('Admin123');

    // Klik tombol login
    cy.get('button.orangehrm-login-button').click();

    // Memastikan pesan kesalahan muncul
    cy.contains('Invalid credentials').should('be.visible');

  });

  // TC11 - Logout setelah berhasil login
  it('TC11 - Logout setelah berhasil login', () => {

    // Membuka halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Mengisi username
    cy.get('input[name="username"]').type('Admin');

    // Mengisi password
    cy.get('input[name="password"]').type('admin123');

    // Klik tombol login
    cy.get('button.orangehrm-login-button').click();

    // Memastikan dashboard berhasil dibuka
    cy.url().should('include', '/dashboard/index');

    // Klik menu profil pengguna
    cy.get('.oxd-userdropdown-tab').click();

    // Klik tombol Logout
    cy.contains('Logout').click();

    // Memastikan pengguna kembali ke halaman login
    cy.url().should('include', '/auth/login');

    // Memastikan kolom username tampil kembali
    cy.get('input[name="username"]').should('be.visible');

  });

 
  // TC12 - Mengakses dashboard tanpa login
  it('TC12 - Mengakses dashboard tanpa login', () => {

    // Membersihkan cookies dan local storage
    cy.clearCookies();
    cy.clearLocalStorage();

    // Membuka halaman dashboard secara langsung
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

    // Memastikan pengguna diarahkan ke halaman login
    cy.url().should('include', '/auth/login');

    // Memastikan kolom username tampil
    cy.get('input[name="username"]').should('be.visible');

  });

});
