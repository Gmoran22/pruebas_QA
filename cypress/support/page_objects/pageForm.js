class pageForm{
    
    typeNameForm(){
        cy.get("input[formcontrolname='name']").should("be.visible").type('Gabriela');
    }
    
    address1(){
        cy.get("input[formcontrolname='addressLine1']").should("be.visible").type('Pepito 1234');
    }

    address2(){
        cy.get("input[formcontrolname='addressLine2']").should("be.visible").type('Lucero 2323');
    }

    pin(){
        cy.get("input[formcontrolname='pincode']").should("be.visible").type('654321');
    }

    state(){
        cy.get("input[formcontrolname='state']").should("be.visible").type('Buenos Aires');
    }

}module.exports = new pageForm();