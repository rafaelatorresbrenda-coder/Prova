import {generoEnum,Prestador} from './models/prestador.js';

const prestador1 = new Prestador(1, 'Bruna Silva', 'bruna.silva@gmail.com', '12345678', 'Razão Social Ltda', generoEnum.FEMININO, '1984-12-01T00:00:00');

const prestador2 = new Prestador(2, 'João Silva', 'joão.silva@gmail.com', '345786349', 'Razão Social S.A.', generoEnum.MASCULINO, '1990-08-01T00:00:00');

console.log(prestador1.perfil1());
console.log(prestador2.perfil1());

