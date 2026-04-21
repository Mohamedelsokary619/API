
var request = new XMLHttpRequest();
request.open ("GET","https://jsonplaceholder.typicode.com/posts");

request.send();
request.addEventListener("readystatechange",function(){
    if(request.readyState == 4)
    {
        var userPost = JSON.parse(request.responseText)
        var posts =``;
        for(var i = 0 ; i < userPost.length ; i++)
        {
            posts+=`
            <tr>
               <td>${userPost[i].userId}</td>
                <td>${userPost[i].id}</td>
                <td>${userPost[i].title}</td>
                <td>${userPost[i].body}</td>
                </tr`

        }
        document.getElementById("postsData").innerHTML = posts;

    }
});




