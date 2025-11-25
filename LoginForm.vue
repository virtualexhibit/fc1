<template>
  <div class="login-wrapper">
<div class="floating-hearts">
  <span class="heart">💗</span>
  <span class="heart">💕</span>
  <span class="heart">💖</span>
  <span class="heart">💞</span>
  <span class="heart">💘</span>
  <span class="heart">💝</span>
  <span class="heart">💗</span>
  <span class="heart">💕</span>
  <span class="heart">💖</span>
  <span class="heart">💞</span>
</div>

    <div class="login-card">
      <h2 class="title">Login </h2>

      <form @submit.prevent="handleLogin">
        <!-- USERNAME -->
        <label class="cute-label">Username</label>
        <input v-model="username" type="text" class="cute-input" />

        <!-- PASSWORD -->
        <label class="cute-label">Password</label>
        <input v-model="password" type="password" class="cute-input" />

        <button type="submit" class="btn-pink">Login</button>
      </form>
    </div>
  </div>
</template>


<script>
export default {
  name: "LoginForm",

  data() {
    return {
      username: "",
      password: "",
      correctUsername: "testUser",
      correctPassword: "Test@123"
    };
  },

  methods: {
    validateUsername() {
      const usernameRegex = /^[\p{L}\p{N}]+$/u;

      if (!this.username) {
        alert("Username is required!");
        return false;
      }
      if (!usernameRegex.test(this.username)) {
        alert("Username must contain letters or numbers only (no symbols!).");
        return false;
      }
      return true;
    },

    validatePassword() {
      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w]).{8,}$/;

      if (!this.password) {
        alert("Password is required!");
        return false;
      }
      if (!passwordRegex.test(this.password)) {
        alert(
          "Password must include uppercase, lowercase, number, and symbol (min 8 chars)."
        );
        return false;
      }
      return true;
    },

    handleLogin() {
      if (!this.validateUsername()) return;
      if (!this.validatePassword()) return;

      if (
        this.username === this.correctUsername &&
        this.password === this.correctPassword
      ) {
        alert("Login successful! Welcome cutie!");
      } else {
        alert("Invalid username or password! Try again ♡");
      }
    }
  }
};
</script>

<style scoped>
/* BACKGROUND */
.login-wrapper {
  height: 100vh;
  background: #ffe6f2;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* CARD */
.login-card {
  width: 330px;
  padding: 25px;
  background: white;
  border-radius: 20px;
  border: 3px solid #ffb6d9;
  box-shadow: 0 6px 15px rgba(255, 150, 200, 0.3);
  text-align: center;
}

/* TITLE */
.title {
  margin-bottom: 20px;
  font-weight: bold;
  color: #e75480;
  font-family: "Poppins", sans-serif;
}

/* LABELS */
.cute-label {
  display: block;
  text-align: left;
  margin-top: 10px;
  margin-bottom: 5px;
  color: #c13e6b;
  font-weight: 600;
  font-size: 14px;
}

/* INPUTS */
.cute-input {
  width: 100%;
  padding: 10px;
  border-radius: 12px;
  border: 2px solid #ffb9d4;
  font-size: 14px;
  outline: none;
  transition: 0.2s;
}

.cute-input:focus {
  border-color: #ff6ea8;
  box-shadow: 0 0 6px rgba(255, 120, 180, 0.4);
}

/* BUTTON */
.btn-pink {
  width: 100%;
  margin-top: 20px;
  padding: 12px;
  background: #ff8bb3;
  color: white;
  font-weight: bold;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  transition: 0.2s;
  font-size: 15px;
}

.btn-pink:hover {
  background: #ff6eaa;
}

/* FLOATING HEARTS CONTAINER */
.floating-hearts {
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

/* HEART PIECES */
.heart {
  position: absolute;
  bottom: -30px;
  font-size: 22px;
  animation: floatUp 7s linear infinite;
  opacity: 0.8;
}

/* RANDOM POSITIONS + RANDOM SPEED */
.heart:nth-child(1) { left: 10%; animation-duration: 8s; animation-delay: 0s; }
.heart:nth-child(2) { left: 25%; animation-duration: 10s; animation-delay: 1s; }
.heart:nth-child(3) { left: 40%; animation-duration: 7s; animation-delay: 2s; }
.heart:nth-child(4) { left: 55%; animation-duration: 9s; animation-delay: 0.5s; }
.heart:nth-child(5) { left: 70%; animation-duration: 11s; animation-delay: 1.3s; }
.heart:nth-child(6) { left: 85%; animation-duration: 8.5s; animation-delay: 2.5s; }
.heart:nth-child(7) { left: 15%; animation-duration: 9.5s; animation-delay: 1.7s; }
.heart:nth-child(8) { left: 35%; animation-duration: 12s; animation-delay: 0.8s; }
.heart:nth-child(9) { left: 60%; animation-duration: 10.5s; animation-delay: 2.2s; }
.heart:nth-child(10) { left: 78%; animation-duration: 9s; animation-delay: 0.3s; }

/* ANIMATION */
@keyframes floatUp {
  0% {
    transform: translateY(0) translateX(-10px);
    opacity: 0;
  }
  20% { opacity: 1; }
  100% {
    transform: translateY(-120vh) translateX(10px);
    opacity: 0;
  }
}


</style>
