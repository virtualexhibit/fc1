<template>
  <div>
    <!-- DROPDOWN -->
    <div class="dropdown" @click="toggleDropdown" :class="{ show: isOpen }">
      <button
        class="btn btn-secondary dropdown-toggle"
        type="button"
        aria-expanded="isOpen"
      >
        Account
      </button>

      <ul class="dropdown-menu" :class="{ show: isOpen }" @click.stop>
        <li>
          <button class="dropdown-item" @click="logout">Logout</button>
        </li>
        <li>
          <button class="dropdown-item" @click="deleteUser">Delete User</button>
        </li>
        <li>
          <button class="dropdown-item" @click="openPasswordModal">
            Update Password
          </button>
        </li>
      </ul>
    </div>

    <!-- PASSWORD UPDATE MODAL -->
    <div v-if="showPasswordModal" class="modal-backdrop">
      <div class="modal-box">
        <h3>Update Password</h3>

        <label>Old Password:</label>
        <input type="password" v-model="oldPassword" />

        <label>New Password:</label>
        <input type="password" v-model="newPassword" />

        <label>Confirm New Password:</label>
        <input type="password" v-model="confirmPassword" />

        <div class="modal-actions">
          <button class="btn btn-primary" @click="submitPasswordChange">
            Save
          </button>
          <button class="btn btn-secondary" @click="closePasswordModal">
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "VueDropdown",
  data() {
    return {
      isOpen: false,
      showPasswordModal: false,

      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    };
  },
  methods: {
    toggleDropdown() {
      this.isOpen = !this.isOpen;
    },

    logout() {
      console.log("Logging out...");
    },

    deleteUser() {
      console.log("Deleting user...");
    },

    openPasswordModal() {
      this.showPasswordModal = true;
      this.isOpen = false;
    },

    closePasswordModal() {
      this.showPasswordModal = false;
      this.oldPassword = "";
      this.newPassword = "";
      this.confirmPassword = "";
    },

    submitPasswordChange() {
      if (!this.oldPassword || !this.newPassword || !this.confirmPassword) {
        alert("Please fill out all fields.");
        return;
      }

      if (this.newPassword !== this.confirmPassword) {
        alert("New passwords do not match.");
        return;
      }
      console.log("Submitting password change...");
      console.log("OLD:", this.oldPassword);
      console.log("NEW:", this.newPassword);

      alert("Password updated successfully!");
      this.closePasswordModal();
    },
  },
};
</script>

<style>
/* Dropdown fix */
.dropdown-menu {
  display: none;
}
.dropdown-menu.show {
  display: block;
}

/* SIMPLE MODAL STYLE */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-box {
  background: #fff;
  padding: 20px;
  width: 320px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.modal-box input {
  width: 100%;
  padding: 6px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
