//animates fish on screen w catching minigame
//last updated: 2026-08-26
//STATUS: UNFINISHED

//TODO LIST
// add more fish
// fish tank(s)
// fish tank(s) save data
// fish tank fish info

let fishdex = new Array();
let fish_list = new Array();

async function fish_game(){
	//document.getElementById("fish-overlay").innerHTML = "<img class=\"fish\" src=\"./fish/test_fish.png\" onclick=\"fish_catch(this)\">";
	document.getElementById("fish-overlay").innerHTML = "";
	const fish_list = "./fish.json";

	//get json file
	const response = await fetch(fish_list);
	
	//convert json file to object
	const fish_list_obj = await response.json();
	fishdex = fish_list_obj.fishies;
	
	fish_update();
}

const MAX_FISH = 100;
const FISH_SPAWN_RATE = 0.05;

function fish_update(){
		//random fish spawn chance
		if(fish_list.length < MAX_FISH){
			if(Math.random() <= FISH_SPAWN_RATE){
				let rand_fish = fishdex[Math.floor(Math.random()*(fishdex.length - 1))];
				if(Math.random() <= rand_fish.spawn_rate){
					//TODO fix fish depth randomness to be determined by json file params
					//TODO slightly randomize fish size based on actual fish
					//TODO confine fish locations to on screen horizontally
					fish_list.push(new Fish(rand_fish.species, rand_fish.hyperlink, rand_fish.speed, (Math.random()*0.4 + 0.8)*rand_fish.size, rand_fish.depth+(Math.floor(Math.random()*400) - 200), fish_list.length));
				}
		}
		}
		
		//find all fishy elements
		let fish_elements = document.getElementById("fish-overlay").getElementsByClassName("fish");	
		
		//update xlim and ylims based on screen size
		let xlim = document.getElementsByTagName("body")[0].offsetWidth;
		let ylim = document.getElementsByTagName("body")[0].offsetHeight;


		//move each fish
		for(let i = 0; i < fish_elements.length; i++){
			let fish_obj = fish_list[i];
			let newX =  fish_elements[i].offsetLeft + fish_obj.speed*fish_obj.direction;
			if(newX >= xlim - fish_elements[i].offsetWidth){
				fish_list[i].direction = -1;
				newX = xlim - fish_elements[i].offsetWidth;
				fish_elements[i].style.transform = "scaleX(-1)";
			}
			if(newX <= 0){
				newX = 0;
				fish_list[i].direction = 1;
				fish_elements[i].style.transform = "scaleX(1)";
			}

			fish_elements[i].style.left = newX + 'px'; 
		}

	//recall code after a delay
	//TODO at opt out for fishies
	setTimeout(fish_update,60);
}

function fish_catch(element){
	let fish_id = parseInt(element.id.replace("fish",""));
	alert("fish caught!! you caught fish number " + fish_id + ". It is a " + fish_list[fish_id].species + "\n length: " + Math.round(fish_list[fish_id].size*100)/100);
}

function Fish(species, hyperlink, speed, size, depth, id_num){
	this.species = species;
	this.hyperlink=hyperlink;
	this.speed = speed;
	this.id = id_num;
	this.size = size;
	this.depth = depth;
	this.direction = 1;
	document.getElementById("fish-overlay").innerHTML += "<img src=\"" + hyperlink + "\" id=\"fish" + id_num + "\" class=\"fish\" onclick=\"fish_catch(this)\">";
	document.getElementById("fish" + String(id_num)).style.top = depth + 'px'; 
	document.getElementById("fish" + String(id_num)).style.maxWidth = size + '%'; 
}
