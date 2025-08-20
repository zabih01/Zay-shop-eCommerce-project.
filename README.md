## 🛍️ Zay Shop E-commerce Interactivity  

<p align="center">
  <img src="https://raw.githubusercontent.com/your-username/zay-shop-ecommerce/main/cart.svg" width="150" />
</p>
<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 64 64">
  <!-- Cart body -->
  <polyline points="2,6 12,6 20,40 52,40 60,16 16,16" 
            fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  
  <!-- Wheels -->
  <circle cx="24" cy="50" r="4" fill="black">
    <animateTransform attributeName="transform" type="rotate" from="0 24 50" to="360 24 50" dur="2s" repeatCount="indefinite"/>
  </circle>
  <circle cx="44" cy="50" r="4" fill="black">
    <animateTransform attributeName="transform" type="rotate" from="0 44 50" to="360 44 50" dur="2s" repeatCount="indefinite"/>
  </circle>

  <!-- Moving box inside cart -->
  <rect x="18" y="18" width="10" height="10" fill="black">
    <animate attributeName="y" values="18;10;18" dur="1.5s" repeatCount="indefinite"/>
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <circle cx="60" cy="60" r="50" stroke="black" stroke-width="8" fill="none" opacity="0.2"/>
  <circle cx="60" cy="60" r="50" stroke="black" stroke-width="8" fill="none"
          stroke-dasharray="314" stroke-dashoffset="235">
    <animateTransform
      attributeName="transform"
      type="rotate"
      from="0 60 60"
      to="360 60 60"
      dur="2s"
      repeatCount="indefinite"/>
  </circle>
</svg>

  </rect>
</svg>
