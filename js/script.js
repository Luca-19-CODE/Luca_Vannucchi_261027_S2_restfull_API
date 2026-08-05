// class movie{
//     constructor(_title, _rating, _link, _image){
//         this.title = _title;
//         this.rating = _rating;
//         this.link = _link;
//         this.image =_image;
//     }
// }

// !async function(){
// const url = 'https://imdb-top-100-movies.p.rapidapi.com/';
// const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': '0b6a2a9301msh8d40c677966de18p11fd9ejsnb79abc80e157',
// 		'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
// 		// 'Content-Type': 'application/json'
// 	}
// };

//     let data = await fetch(url, options)
//                 .then((response)=> response.json())
//                 .then((result)=> {return result})
//                 .catch((error)=> console.error(error));

//     console.log(data);

//     console.log(data[4].title);

//     let title = data[0].title;
//     let rating = data[0].rating;
//     let link = data[0].imdb_link;
//     let image = data[0].image;

//     let newMovie = new movie(title, rating, link, image);

//     document.getElementById('title').innerHTML = newMovie.title;
//     document.getElementById('content').innerHTML = newMovie.rating + "<br>" + newMovie.link + "<br>" + "<IMG src='" + newMovie.image + "'>";

//     console.log(newMovie);


// }();