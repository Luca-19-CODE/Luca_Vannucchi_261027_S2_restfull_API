
class anime{
    constructor(_title, _genres, _link, _image){
        this.title = _title;
        this.genres = _genres;
        this.link = _link;
        this.image =_image;
    }
}

!async function(){
const url = 'https://anime-db.p.rapidapi.com/anime?page=1&size=10&search=Fullmetal&genres=Fantasy%2CDrama&sortBy=ranking&sortOrder=asc';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '0b6a2a9301msh8d40c677966de18p11fd9ejsnb79abc80e157',
		'x-rapidapi-host': 'anime-db.p.rapidapi.com',
		// 'Content-Type': 'application/json'
	}
};

     let data = await fetch(url, options)
                .then((response)=> response.json())
                .then((result)=> {return result})
                .catch((error)=> console.error(error));

    console.log(data);

    console.log(data.data[3].title);
    const row = data.data[0]
    console.log("row", row);
    let title = row.title;
    let genres = row.genres;
    let link = row.link;
    let image = row.image;

    let newAnime = new anime(title, genres, link, image);

    document.getElementById('title').innerHTML = newAnime.title;
    document.getElementById('content').innerHTML = newAnime.genres + "<br>" + newAnime.link + "<br>" + "<IMG src='" + newAnime.image + "'>";

    console.log(newAnime);


}();