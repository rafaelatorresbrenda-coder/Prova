
export const generoEnum = Object.freeze({
     MASCULINO: 'MASCULINO',
     FEMININO: 'FEMININO',
     OUTRO: 'OUTRO'
});


 export class Prestador {
    id;
    nome;
    email;
    cnpj;
    razaoSocial;
    genero;
    dataNascimento;
    
    constructor(id, nome, email, cnpj, razaoSocial, genero, dataNascimento) {

        this.id = id;
        this.nome = nome;
        this.email = email;
        this.cnpj = cnpj;
        this.razaoSocial = razaoSocial;
        this.genero = genero;
        this.dataNascimento = new Date(dataNascimento);
    }

   perfil1() {
     return { 'id': this.id, 'nome': this.nome, 'email': this.email, 'cnpj': this.cnpj, 'razaoSocial': this.razaoSocial, 'genero': this.genero, 'dataNascimento': this.dataNascimento.toISOString()};
   }

}

/*
const prestador1 = new Prestador(1, 'Bruna Silva', 'bruna.silva@gmail.com', '12345678', 'Razão Social Ltda', generoEnum.FEMININO, '1984-12-01T00:00:00');

console.log(prestador1.perfil1());
*/