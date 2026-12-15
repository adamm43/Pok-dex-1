<?php

// Étape 5 : les Pokémon viennent maintenant de la base de données.

require __DIR__ . '/src/db.php';
require __DIR__ . '/src/pokemon.php';

$pageTitle = 'Catalogue';

$db = getDb();

$pokemons = findAllPokemons($db);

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
