describe('ReqRes API Automation', () => {

  const baseUrl = 'https://reqres.in/api';

  // TC01 - Get List Users Page 1
  it('TC01 - Get list users page 1', () => {
    cy.request(`${baseUrl}/users?page=1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.page).to.eq(1);
      expect(response.body.data).to.be.an('array');
      expect(response.body.data.length).to.be.greaterThan(0);
    });
  });

  // TC02 - Get List Users Page 2
  it('TC02 - Get list users page 2', () => {
    cy.request(`${baseUrl}/users?page=2`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.page).to.eq(2);
      expect(response.body.data[0].id).to.eq(7);
    });
  });

  // TC03 - Get Single User
  it('TC03 - Get single user', () => {
    cy.request(`${baseUrl}/users/2`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data.id).to.eq(2);
      expect(response.body.data.email)
        .to.eq('janet.weaver@reqres.in');
    });
  });

  // TC04 - User Not Found
  it('TC04 - Get user not found', () => {
    cy.request({
      url: `${baseUrl}/users/23`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body).to.be.an('object');
    });
  });

  // TC05 - Get List Resources
  it('TC05 - Get list resources', () => {
    cy.request(`${baseUrl}/unknown`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data).to.be.an('array');
      expect(response.body.data.length).to.be.greaterThan(0);
    });
  });

  // TC06 - Get Single Resource
  it('TC06 - Get single resource', () => {
    cy.request(`${baseUrl}/unknown/2`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data.id).to.eq(2);
      expect(response.body.data.name).to.eq('fuchsia rose');
    });
  });

  // TC07 - Resource Not Found
  it('TC07 - Get resource not found', () => {
    cy.request({
      url: `${baseUrl}/unknown/23`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body).to.be.an('object');
    });
  });

  // TC08 - Create User
  it('TC08 - Create user', () => {
    cy.request('POST', `${baseUrl}/users`, {
      name: 'Indy Rahmawati',
      job: 'QA Engineer'
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.name).to.eq('Indy Rahmawati');
      expect(response.body.job).to.eq('QA Engineer');
      expect(response.body.id).to.exist;
    });
  });

  // TC09 - Update User (PUT)
  it('TC09 - Update user with PUT', () => {
    cy.request('PUT', `${baseUrl}/users/2`, {
      name: 'Indy Rahmawati',
      job: 'Senior QA Engineer'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.name).to.eq('Indy Rahmawati');
      expect(response.body.job).to.eq('Senior QA Engineer');
      expect(response.body.updatedAt).to.exist;
    });
  });

  // TC10 - Update User (PATCH)
  it('TC10 - Update user with PATCH', () => {
    cy.request('PATCH', `${baseUrl}/users/2`, {
      job: 'Automation QA'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.job).to.eq('Automation QA');
      expect(response.body.updatedAt).to.exist;
    });
  });

  // TC11 - Delete User
  it('TC11 - Delete user', () => {
    cy.request('DELETE', `${baseUrl}/users/2`).then((response) => {
      expect(response.status).to.eq(204);
      expect(response.body).to.be.empty;
    });
  });

  
  // TC12 - Register Successful
  it('TC12 - Register successful', () => {
    cy.request('POST', `${baseUrl}/register`, {
      email: 'eve.holt@reqres.in',
      password: 'pistol'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body.token).to.be.a('string').and.not.be.empty;
    });
  });


});
