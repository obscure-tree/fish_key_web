// Script to update blog page based on blog entries in json file
// Last updated 8/26/2026
// STATUS: UNFINISHED


async function display_blogs() {
	//file containing blog entries
	const blog_list_file_name = "./blog_list.json";

	//get json file
	const response = await fetch(blog_list_file_name);
	
	//convert json file to object
	const blog_list_obj = await response.json();
	const blog_list = blog_list_obj.blog_list;
	document.getElementById("blog-list").innerHTML = "";
	
	for(let i = 0; i < blog_list.length; i++){	
		let blog_post = blog_list[i];
		console.log(blog_post);
		document.getElementById("blog-list").innerHTML += "<a href=\"" + blog_post.hyperlink + "\">" + blog_post.title + "</a>";
		document.getElementById("blog-list").innerHTML += "<p>" + blog_post.created_date + "</p>";
		document.getElementById("blog-list").innerHTML += "<p>" + blog_post.brief_text + "</p>";
		document.getElementById("blog-list").innerHTML += "<p>";
		for(let j = 0; j < blog_post.tags.length; j++){
			document.getElementById("blog-list").innerHTML += blog_post.tags[j];
			if(j < blog_post.tags.length - 1){
			document.getElementById("blog-list").innerHTML += ",";
			}
		}
		document.getElementById("blog-list").innerHTML += "</p>";
	}
	document.getElementById("blog-list").innerHTML += "yay";
}
