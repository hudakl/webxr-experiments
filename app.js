import * as THREE from 'three';

class App{
	constructor(){
		const container = document.createElement( 'div' );
		document.body.appendChild( container );
		console.log("App constructor executed");
	}	
}

export { App };