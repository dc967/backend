const express = require('express')
const app = express()
const port = 3000
require('dotenv').config();

const githubData = {
    "login": "Dinesh321",
  "id": 13402350,
  "node_id": "MDQ6VXNlcjEzNDAyMzUw",
  "avatar_url": "https://avatars.githubusercontent.com/u/13402350?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Dinesh321",
  "html_url": "https://github.com/Dinesh321",
  "followers_url": "https://api.github.com/users/Dinesh321/followers",
  "following_url": "https://api.github.com/users/Dinesh321/following{/other_user}",
  "gists_url": "https://api.github.com/users/Dinesh321/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Dinesh321/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Dinesh321/subscriptions",
  "organizations_url": "https://api.github.com/users/Dinesh321/orgs",
  "repos_url": "https://api.github.com/users/Dinesh321/repos",
  "events_url": "https://api.github.com/users/Dinesh321/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Dinesh321/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 2,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2015-07-19T09:02:26Z",
  "updated_at": "2019-12-14T18:19:21Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter' , (req, res) => {
    res.send('dinesh_kumar_choudhary')
})

app.get('/login', (req, res) => {
    res.send('<h1>please login at chai aur code</h1>')
})

app.get('/github', (req,res) =>{
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})

