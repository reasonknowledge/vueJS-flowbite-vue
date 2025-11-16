<template>
  <div id="app">
    <nav >
      <div class="">
        <div class="bg-blue-500 text-white space-x-3 p-4">
          <RouterLink to="/">Accueil</RouterLink>
          <RouterLink to="/services">Services</RouterLink>
          <RouterLink to="/contact">Contact</RouterLink>
        </div>
      </div>
    </nav>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>
