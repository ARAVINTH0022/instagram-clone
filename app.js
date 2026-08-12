// INITIAL STATE & DUMMY DATA
const postsData = [
  {
    id: 1,
    username: 'alex_dev',
    avatar: 'assets/avatar_user.jpg',
    location: 'Banff National Park, Canada',
    image: 'assets/post_sunset.jpg',
    likes: 1240,
    caption: 'Chasing golden hour in the Canadian Rockies! 🏔️✨ What a breathtaking view.',
    time: '2 HOURS AGO',
    isLiked: false,
    isSaved: false,
    comments: [
      { username: 'maya_design', text: 'Insane colors! Stunning shot 📸' },
      { username: 'sarah_code', text: 'Need to visit this spot ASAP 😍' }
    ]
  },
  {
    id: 2,
    username: 'maya_design',
    avatar: 'assets/avatar_user.jpg',
    location: 'San Francisco, CA',
    image: 'assets/post_workspace.jpg',
    likes: 856,
    caption: 'Late night coding vibes & minimalist setup ✨ Tech stack setup complete!',
    time: '5 HOURS AGO',
    isLiked: true,
    isSaved: true,
    comments: [
      { username: 'aravinth_0022', text: 'Clean setup! What monitor mount is that?' },
      { username: 'rohit_react', text: 'VS Code theme looks super clean 👌' }
    ]
  }
];

// DOM ELEMENTS
const postsFeed = document.getElementById('posts-feed');
const exploreGrid = document.getElementById('explore-grid');
const profileGrid = document.getElementById('profile-grid');
const themeToggleBtn = document.getElementById('theme-toggle');
const themeText = document.getElementById('theme-text');
const createModal = document.getElementById('create-modal');
const storyModal = document.getElementById('story-modal');
const createPostForm = document.getElementById('create-post-form');

// RENDER POSTS TO FEED
function renderPosts() {
  if (!postsFeed) return;
  postsFeed.innerHTML = '';

  postsData.forEach(post => {
    const postElement = document.createElement('article');
    postElement.className = 'post-card';
    postElement.innerHTML = `
      <div class="post-header">
        <div class="post-user-info">
          <div class="post-avatar-ring">
            <img src="${post.avatar}" alt="${post.username}">
          </div>
          <div>
            <div class="post-user-name">${post.username}</div>
            <div class="post-time">${post.location ? post.location + ' • ' : ''}${post.time}</div>
          </div>
        </div>
        <button class="post-more-btn"><i class="fa-solid fa-ellipsis"></i></button>
      </div>

      <div class="post-image-container" data-postid="${post.id}">
        <img src="${post.image}" alt="Post image">
      </div>

      <div class="post-actions">
        <div class="left-actions">
          <button class="action-btn like-btn ${post.isLiked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
            <i class="${post.isLiked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <button class="action-btn"><i class="fa-regular fa-comment"></i></button>
          <button class="action-btn"><i class="fa-regular fa-paper-plane"></i></button>
        </div>
        <button class="action-btn save-btn ${post.isSaved ? 'saved' : ''}" onclick="toggleSave(${post.id})">
          <i class="${post.isSaved ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
        </button>
      </div>

      <div class="post-likes">${post.likes.toLocaleString()} likes</div>

      <div class="post-caption">
        <span class="caption-username">${post.username}</span>
        ${post.caption}
      </div>

      <div class="comments-list">
        ${post.comments.map(c => `
          <div style="font-size: 13px; margin-bottom: 4px;">
            <strong>${c.username}</strong> ${c.text}
          </div>
        `).join('')}
      </div>

      <div class="comments-link" onclick="focusCommentInput(${post.id})">
        View all ${post.comments.length} comments
      </div>

      <div class="post-add-comment">
        <input type="text" class="comment-input" id="comment-input-${post.id}" placeholder="Add a comment...">
        <button class="post-btn" onclick="addComment(${post.id})">Post</button>
      </div>
    `;
    postsFeed.appendChild(postElement);
  });
}

// TOGGLE LIKE
function toggleLike(postId) {
  const post = postsData.find(p => p.id === postId);
  if (post) {
    post.isLiked = !post.isLiked;
    post.likes += post.isLiked ? 1 : -1;
    renderPosts();
  }
}

// TOGGLE SAVE
function toggleSave(postId) {
  const post = postsData.find(p => p.id === postId);
  if (post) {
    post.isSaved = !post.isSaved;
    renderPosts();
  }
}

// ADD COMMENT
function addComment(postId) {
  const input = document.getElementById(`comment-input-${postId}`);
  if (!input || !input.value.trim()) return;

  const post = postsData.find(p => p.id === postId);
  if (post) {
    post.comments.push({
      username: 'aravinth_0022',
      text: input.value.trim()
    });
    input.value = '';
    renderPosts();
  }
}

function focusCommentInput(postId) {
  const input = document.getElementById(`comment-input-${postId}`);
  if (input) input.focus();
}

// RENDER EXPLORE & PROFILE GRIDS
function renderGrids() {
  const gridImages = [
    'assets/post_sunset.jpg',
    'assets/post_workspace.jpg',
    'assets/post_sunset.jpg',
    'assets/post_workspace.jpg',
    'assets/post_sunset.jpg',
    'assets/post_workspace.jpg'
  ];

  if (exploreGrid) {
    exploreGrid.innerHTML = gridImages.map(img => `
      <div class="grid-item">
        <img src="${img}" alt="Explore item">
        <div class="grid-overlay">
          <span><i class="fa-solid fa-heart"></i> 1.2k</span>
          <span><i class="fa-solid fa-comment"></i> 48</span>
        </div>
      </div>
    `).join('');
  }

  if (profileGrid) {
    profileGrid.innerHTML = gridImages.map(img => `
      <div class="grid-item">
        <img src="${img}" alt="Profile post">
        <div class="grid-overlay">
          <span><i class="fa-solid fa-heart"></i> 850</span>
          <span><i class="fa-solid fa-comment"></i> 32</span>
        </div>
      </div>
    `).join('');
  }
}

// TAB NAVIGATION SWITCHER
document.querySelectorAll('[data-tab]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const targetTab = btn.getAttribute('data-tab');

    // Update active nav items
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.remove('active'));
    document.querySelectorAll(`[data-tab="${targetTab}"]`).forEach(b => b.classList.add('active'));

    // Update views
    document.querySelectorAll('.view-section').forEach(view => view.classList.remove('active'));

    const activeView = document.getElementById(`${targetTab}-view`);
    if (activeView) {
      activeView.classList.add('active');
    } else {
      // Default fallback to home
      document.getElementById('home-view').classList.add('active');
    }
  });
});

// THEME TOGGLE (DARK / LIGHT MODE)
themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  const isDark = document.body.classList.contains('dark-theme');
  themeText.textContent = isDark ? 'Dark Mode' : 'Light Mode';
  themeToggleBtn.querySelector('i').className = isDark ? 'fa-solid fa-moon' : 'fa-regular fa-sun';
});

// CREATE POST MODAL LOGIC
const createBtn = document.getElementById('create-post-btn');
const mobileCreateBtn = document.getElementById('mobile-create-btn');
const closeCreateModal = document.getElementById('close-create-modal');

if (createBtn) createBtn.addEventListener('click', () => createModal.classList.add('active'));
if (mobileCreateBtn) mobileCreateBtn.addEventListener('click', () => createModal.classList.add('active'));
if (closeCreateModal) closeCreateModal.addEventListener('click', () => createModal.classList.remove('active'));

// PRESET IMAGE BUTTONS IN MODAL
document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const url = btn.getAttribute('data-url');
    document.getElementById('post-image-url').value = url;
  });
});

// CREATE POST FORM SUBMISSION
createPostForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const imageUrl = document.getElementById('post-image-url').value;
  const caption = document.getElementById('post-caption').value;
  const location = document.getElementById('post-location').value;

  const newPost = {
    id: Date.now(),
    username: 'aravinth_0022',
    avatar: 'assets/avatar_user.jpg',
    location: location || 'San Francisco, CA',
    image: imageUrl,
    likes: 1,
    caption: caption,
    time: 'JUST NOW',
    isLiked: true,
    isSaved: false,
    comments: []
  };

  postsData.unshift(newPost);
  renderPosts();
  createModal.classList.remove('active');
  createPostForm.reset();
});

// STORY VIEWER MODAL
const storyItems = document.querySelectorAll('.story-item[data-username]');
const closeStoryModal = document.getElementById('close-story-modal');
const storyProgressBar = document.getElementById('story-progress');

storyItems.forEach(item => {
  item.addEventListener('click', () => {
    const username = item.getAttribute('data-username');
    const img = item.getAttribute('data-img') || 'assets/post_sunset.jpg';

    document.getElementById('story-username-display').textContent = username;
    document.getElementById('story-image-content').src = img;
    storyModal.classList.add('active');

    storyProgressBar.style.width = '0%';
    setTimeout(() => {
      storyProgressBar.style.width = '100%';
    }, 50);

    setTimeout(() => {
      storyModal.classList.remove('active');
    }, 3500);
  });
});

if (closeStoryModal) {
  closeStoryModal.addEventListener('click', () => {
    storyModal.classList.remove('active');
  });
}

// INITIALIZATION
renderPosts();
renderGrids();
