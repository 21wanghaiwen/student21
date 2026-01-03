// 蜡笔小新风格个人博客交互脚本

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    // 为所有小新按钮添加动画效果
    const shinchanButtons = document.querySelectorAll('.shinchan-btn, .shinchan-btn-lg');
    shinchanButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        // 添加点击音效（模拟小新声音）
        button.addEventListener('click', function() {
            playShinchanSound();
        });
    });
    
    // 为导航链接添加活动状态
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (currentPage === linkPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // 添加卡片悬停效果
    const cards = document.querySelectorAll('.shinchan-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 12px 25px rgba(0, 160, 233, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 20px rgba(0, 160, 233, 0.2)';
        });
    });
    
    // 初始化轮播图（如果在页面中）
    initCarousel();
    
    // 初始化表单验证（如果在页面中）
    initFormValidation();
});

// 模拟小新声音效果
function playShinchanSound() {
    // 创建音频上下文
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // 创建振荡器
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    // 连接节点
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // 设置声音参数（模拟小新的"动感光波"声音）
    oscillator.frequency.setValueAtTime(440, audioContext.currentTime); // A4音符
    oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.1); // 快速升高到A5
    
    // 设置音量
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    // 播放声音
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
    
    // 添加视觉反馈
    document.body.style.backgroundColor = '#FFDE00';
    setTimeout(() => {
        document.body.style.backgroundColor = '';
    }, 100);
}

// 初始化轮播图
function initCarousel() {
    const carousels = document.querySelectorAll('.carousel');
    if (carousels.length > 0) {
        // Bootstrap轮播图已自动初始化，这里添加自定义效果
        carousels.forEach(carousel => {
            carousel.addEventListener('slide.bs.carousel', function() {
                playShinchanSound();
            });
        });
    }
}

// 初始化表单验证
function initFormValidation() {
    const forms = document.querySelectorAll('.shinchan-form');
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // 简单验证
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = 'var(--shinchan-red)';
                    field.style.backgroundColor = 'rgba(255, 0, 0, 0.1)';
                } else {
                    field.style.borderColor = 'var(--shinchan-blue)';
                    field.style.backgroundColor = '';
                }
            });
            
            if (isValid) {
                // 显示成功消息
                alert('动感光波~ 消息发送成功！biu biu biu!');
                form.reset();
                
                // 添加小新风格的确认动画
                const submitButton = form.querySelector('button[type="submit"]');
                submitButton.innerHTML = '<i class="fas fa-check"></i> 发送成功！';
                submitButton.style.backgroundColor = 'var(--shinchan-green)';
                
                setTimeout(() => {
                    submitButton.innerHTML = '发送消息';
                    submitButton.style.backgroundColor = '';
                }, 2000);
            } else {
                // 显示错误消息
                alert('哎呀~ 好像有地方没填好哦！');
                playShinchanSound();
            }
        });
        
        // 重置表单时恢复样式
        form.addEventListener('reset', function() {
            const fields = form.querySelectorAll('input, textarea, select');
            fields.forEach(field => {
                field.style.borderColor = '';
                field.style.backgroundColor = '';
            });
        });
    });
}

// 添加小新语录随机显示功能
const shinchanQuotes = [
    "我叫野原新之助，今年5岁！",
    "动感光波~ biu biu biu!",
    "小姐，你喜欢吃青椒吗？",
    "妈妈，你回来了！",
    "大象~大象~你的鼻子为什么这么长？",
    "老师，我要上厕所！",
    "美女姐姐，你好漂亮哦~",
    "我要吃巧克力饼干！",
    "动感超人，加油！",
    "小白，我们去散步吧！"
];

function showRandomQuote() {
    const quoteElement = document.getElementById('random-quote');
    if (quoteElement) {
        const randomIndex = Math.floor(Math.random() * shinchanQuotes.length);
        quoteElement.textContent = `"${shinchanQuotes[randomIndex]}"`;
        quoteElement.classList.add('shinchan-quote');
    }
}

// 页面加载时显示随机语录
window.onload = function() {
    showRandomQuote();
    
    // 添加趣味标题效果
    const titles = document.querySelectorAll('.shinchan-font');
    titles.forEach(title => {
        title.addEventListener('mouseenter', function() {
            this.style.color = getRandomShinchanColor();
        });
        
        title.addEventListener('mouseleave', function() {
            this.style.color = '';
        });
    });
};

// 获取随机小新主题色
function getRandomShinchanColor() {
    const colors = ['#FFDE00', '#FF0000', '#00A0E9', '#8DC63F', '#FF69B4'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// 添加页面滚动效果
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const header = document.querySelector('.shinchan-header');
    
    if (header && scrollPosition > 50) {
        header.style.opacity = 0.9;
    } else if (header) {
        header.style.opacity = 1;
    }
});