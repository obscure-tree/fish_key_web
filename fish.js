//animates fish on screen w catching minigame
//last updated: 2026-08-26
//STATUS: UNFINISHED

function fish_game(){
	 document.getElementById("fish-overlay").innerHTML = "<img class=\"fish\" src=\"./fish/test_fish.png\">";
	fish_update();
}

//amount to move for each frame
let speed = 5;

function fish_update(){
		//find all fishy elements
		let fishies = document.getElementById("fish-overlay").getElementsByClassName("fish");	
		
		//update xlim and ylims based on screen size
		let xlim = document.getElementsByTagName("body")[0].offsetWidth;
		let ylim = document.getElementsByTagName("body")[0].offsetHeight;


		//move each fish
		for(let i = 0; i < fishies.length; i++){
			let newX =  fishies[i].offsetLeft + speed;
			if(newX >= xlim - fishies[i].offsetWidth){
				speed = -1*speed;
				newX = xlim - fishies[i].offsetWidth;
				fishies[i].style.transform = "scaleX(-1)";
			}
			if(newX <= 0){
				newX = 0;
				speed = -1*speed;
				fishies[i].style.transform = "scaleX(1)";
			}

			fishies[i].style.left = newX + 'px'; 
		}

	//recall code after a delay
	//TODO at opt out for fishies
	setTimeout(fish_update,60);
}
