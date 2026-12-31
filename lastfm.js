// gets currently playing song for last.fm
// uses bianca carosa's api
async function getNowPlaying(){
	const username = "obscure_tree";
	const url = "https://lastfm-last-played.biancarosa.com.br/"+username+"/latest-song";
	try {
		const response = await fetch(url);
		if(!response.ok){
			throw new Error("Response status: " +response.status);
		}
		const result = await response.json();
		console.log(result.track);
		updateNowPlaying(result.track["@attr"]["nowplaying"],result.track.album["#text"],result.track.artist["#text"],result.track.image,result.track.name,result.track.url);
	} catch (error) {
		console.error(error.message);
	}
	setTimeout(getNowPlaying(),60000);
}
function updateNowPlaying(nowPlaying, album, artist, images, songName, url){
	document.getElementById("now-playing-status").innerHTML = nowPlaying ? "Now Playing:" : "Last Played";
	document.getElementById("song-title").innerHTML = songName;
	document.getElementById("song-artist").innerHTML = artist;
	document.getElementById("album-title").innerHTML = album;
	document.getElementById("song-image").src = images[2]["#text"];
	document.getElementById("song-url").href = url;
}
