
class pageLogin{

    typeUserName(name){
    cy.get('input[formcontrolname="username"]').should('be.visible').type(name);
    }
    typePassword(password){
    cy.get('input[formcontrolname="password"]').should('be.visible').type(password);
    }
    loginButton(){
        return cy.get('app-login button').contains('Login').click();
         
    }

}module.exports = new pageLogin();