// --- INITIAL DATA ---
const currentUser = {
    name: "Alex Intern",
    handle: "@alex_dev",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
};

// Default posts if LocalStorage is empty
const defaultPosts = [
    {
        id: 1,
        user: "Sarah Design",
        handle: "@sarah_ux",
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        content: "Just finished a new project! #WebDesign #ProdigyInfoTech",
        photo: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        likes: 124,
        isLiked: false,
        comments: [
            { user: "John Tech", text: "Looks amazing!" }
        ],
        time: "15 minutes ago"
    },
    {
        id: 2,
        user: "John Tech",
        handle: "@john_code",
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        content: "Coffee and Code. Best combination for a Monday morning. ☕💻",
        photo: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        likes: 45,
        isLiked: false,
        comments: [],
        time: "2 hours ago"
    }
];

// Load from LS or use Default
let posts = JSON.parse(localStorage.getItem('socialPosts')) || defaultPosts;

const feedContainer = document.getElementById('feedContainer');
const createPostForm = document.getElementById('createPostForm');
const postInput = document.getElementById('postInput');
const imgInput = document.getElementById('imgInput');

// --- RENDER FEED ---
function renderFeed() {
    feedContainer.innerHTML = '';
    
    posts.forEach(post => {
        const feed = document.createElement('div');
        feed.classList.add('feed');
        
        // Heart Icon Class
        const heartClass = post.isLiked ? 'fas fa-heart liked' : 'far fa-heart';
        
        // Render Comments
        let commentsHtml = '';
        post.comments.forEach(c => {
            commentsHtml += `<div class="text-muted"><small><b>${c.user}</b>: ${c.text}</small></div>`;
        });

        // HTML Structure
        feed.innerHTML = `
            <div class="head">
                <div class="user">
                    <div class="profile-photo">
                        <img src="${post.img}">
                    </div>
                    <div class="ingo">
                        <h3>${post.user}</h3>
                        <small>${post.time}</small>
                    </div>
                </div>
                <span class="edit"><i class="fas fa-ellipsis-h"></i></span>
            </div>

            <div class="caption">
                <p>${post.content}</p>
            </div>

            ${post.photo ? `<div class="photo"><img src="${post.photo}"></div>` : ''}

            <div class="action-buttons">
                <div class="interaction-buttons">
                    <span onclick="toggleLike(${post.id})"><i class="${heartClass}"></i></span>
                    <span><i class="far fa-comment-dots"></i></span>
                    <span><i class="fas fa-share-alt"></i></span>
                </div>
            </div>

            <div class="liked-by">
                <p>Liked by <b>${post.likes} people</b></p>
            </div>

            <div class="comments-sec">
                ${commentsHtml}
                <input type="text" class="comment-input" placeholder="Add a comment..." 
                onkeypress="handleComment(event, ${post.id})">
            </div>
        `;
        feedContainer.prepend(feed); // Newest on top
    });
}

// --- ACTIONS ---

// 1. Create Post
createPostForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = postInput.value;
    const imgUrl = imgInput.value;

    if(!text) return;

    const newPost = {
        id: Date.now(),
        user: currentUser.name,
        handle: currentUser.handle,
        img: currentUser.image,
        content: text,
        photo: imgUrl, // Optional Image
        likes: 0,
        isLiked: false,
        comments: [],
        time: "Just Now"
    };

    posts.push(newPost); // Add to array
    saveAndRender();
    createPostForm.reset();
});

// 2. Like Post
window.toggleLike = (id) => {
    const post = posts.find(p => p.id === id);
    if(post.isLiked) {
        post.likes--;
        post.isLiked = false;
    } else {
        post.likes++;
        post.isLiked = true;
    }
    saveAndRender();
};

// 3. Comment
window.handleComment = (e, id) => {
    if(e.key === 'Enter') {
        const text = e.target.value;
        if(!text) return;

        const post = posts.find(p => p.id === id);
        post.comments.push({ user: "You", text: text });
        
        saveAndRender();
    }
};

// 4. Follow Button (Visual only)
window.toggleFollow = (btn) => {
    if(btn.innerText === "Follow") {
        btn.innerText = "Following";
        btn.style.background = "#ccc";
        btn.style.color = "black";
    } else {
        btn.innerText = "Follow";
        btn.style.background = "var(--color-primary)";
        btn.style.color = "white";
    }
};

function saveAndRender() {
    localStorage.setItem('socialPosts', JSON.stringify(posts));
    renderFeed();
}

// Init
renderFeed();