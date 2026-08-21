export function useCartAnimation() {

    function flyToCart(buttonEl, imageUrl) {
        const cartIcon = document.querySelector('.cart-icon-target')
        if (!cartIcon || !buttonEl) return

        const btnRect = buttonEl.getBoundingClientRect()
        const cartRect = cartIcon.getBoundingClientRect()

        // Create flying element
        const fly = document.createElement('div')
        fly.style.cssText = `
            position: fixed;
            z-index: 9999;
            width: 80px;
            height: 80px;
            border-radius: 10px;
            overflow: hidden;
            pointer-events: none;
            left: ${btnRect.left + btnRect.width / 2 - 40}px;
            top: ${btnRect.top + btnRect.height / 2 - 40}px;
            box-shadow: 0 8px 24px rgba(79,70,229,0.5);
            border: 3px solid #4f46e5;
            transition: all 1.2s cubic-bezier(0.4, 0, 0.2, 1);
            opacity: 1;
            transform: scale(1);
        `

        // Show bike image
        if (imageUrl) {
            const img = document.createElement('img')
            img.src = imageUrl
            img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;'
            img.onerror = () => { fly.innerHTML = '🛒' }
            fly.appendChild(img)
        } else {
            fly.style.background = '#4f46e5'
            fly.style.display = 'flex'
            fly.style.alignItems = 'center'
            fly.style.justifyContent = 'center'
            fly.style.fontSize = '32px'
            fly.innerHTML = '🛒'
        }

        document.body.appendChild(fly)

        // Trigger animation after paint
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                const targetX = cartRect.left + cartRect.width / 2 - 40
                const targetY = cartRect.top + cartRect.height / 2 - 40
                const startX = btnRect.left + btnRect.width / 2 - 40
                const startY = btnRect.top + btnRect.height / 2 - 40

                fly.style.left = `${targetX}px`
                fly.style.top = `${targetY}px`
                fly.style.transform = 'scale(0.15)'
                fly.style.opacity = '0.7'
                fly.style.borderRadius = '50%'

                setTimeout(() => {
                    cartIcon.classList.add('cart-bounce')
                    setTimeout(() => cartIcon.classList.remove('cart-bounce'), 400)
                    fly.remove()
                }, 1200)
            })
        })
    }

    return { flyToCart }
}
