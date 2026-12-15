<?php
// Étape 4 : une première page PHP. Le serveur fabrique le HTML, le navigateur ne reçoit que le résultat.
// Niveaux : ★ facile, ★★ moyen. Fais les TODO dans l'ordre de leurs numéros : 1, 2 et 3 (★), puis 4 et 5 (★★).

$pageTitle = 'Catalogue';

// Écrits à la main pour l'instant : à l'étape 5, les Pokémon viendront de la base de données.
$pokemons = [
    ['id' => 1, 'name' => 'Bulbizarre', 'type' => 'Plante'],
    ['id' => 4, 'name' => 'Salamèche', 'type' => 'Feu'],
    ['id' => 7, 'name' => 'Carapuce', 'type' => 'Eau'],
    ['id' => 25, 'name' => 'Pikachu', 'type' => 'Électrik'],
];

// TODO 4 ★★ À toi de jouer : colle ici le haut de la page (partials/header.php). Pourquoi, découpage et indices : page de l'étape 4, section « TODO 4 ».
require __DIR__ . '/partials/header.php';
?>
<p class="status"><?= count($pokemons) ?> Pokémon</p>
<ul class="grid">
  <?php foreach ($pokemons as $pokemon) :?>
  <li>
    <div class="card">
      <!-- TODO 3 ★ À toi de jouer : le numéro sur trois chiffres, à la place de 001. Pourquoi, découpage et indices : page de l'étape 4, section « TODO 3 ». -->
      <span class="card-number">
        #<?= str_pad($pokemon['id'], 3, '0', STR_PAD_LEFT) ?>
      </span>
      <img class="card-image" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/<?= $pokemon['id'] ?>.png" alt="<?= $pokemon['name'] ?>" width="72" height="72">
      <span class="card-name"><?= $pokemon['name'] ?></span>
    </div>
  </li>
  <?php endforeach; ?>
</ul>
<?php require __DIR__ . '/partials/footer.php'; ?>
