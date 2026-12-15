// Étape 3 : mon équipe
const TEAM_MAX = 6;
let team = [];

// ★ Vérifie si un Pokémon est déjà dans l'équipe.
function isInTeam(id) {
  return team.includes(id);
}

// ★ Retire un Pokémon sans modifier l'ordre des autres.
function removeFromTeam(id) {
  team = team.filter(pokemonId => pokemonId !== id);
}

// ★★ Ajoute un Pokémon à l'équipe.
function addToTeam(id) {
  const pokemon = allPokemons.find(p => p.id === id);

  if (!pokemon) {
    return {
      ok: false,
      message: 'Pokémon introuvable.'
    };
  }

  if (isInTeam(id)) {
    return {
      ok: false,
      message: `${pokemon.name} est déjà dans votre équipe.`
    };
  }

  if (team.length >= TEAM_MAX) {
    return {
      ok: false,
      message: `Équipe complète (${TEAM_MAX}/${TEAM_MAX}) : retirez un Pokémon depuis Mon équipe.`
    };
  }

  team.push(id);

  return {
    ok: true,
    message: `${pokemon.name} rejoint votre équipe !`
  };
}

// Affiche un message sur la fiche du Pokémon.
function showDetailMessage(text) {
  const message = document.querySelector('#detail-message');
  message.textContent = text;
}

// Met à jour le bouton sur la fiche du Pokémon.
function updateTeamButton(pokemon) {
  const button = document.querySelector('#team-toggle');

  button.classList.remove('button-outline');
  button.disabled = false;
  button.textContent = "Ajouter à l'équipe";

  showDetailMessage('');

  if (isInTeam(pokemon.id)) {
    button.textContent = "Dans l'équipe · Retirer";
    button.classList.add('button-outline');
    return;
  }

  if (team.length >= TEAM_MAX) {
    button.disabled = true;

    showDetailMessage(
      `Équipe complète (${TEAM_MAX}/${TEAM_MAX}) : retirez un Pokémon depuis Mon équipe.`
    );
  }
}

// ★★★ Affiche l'équipe et actualise les compteurs.
function renderTeam() {
  document.querySelector('#team-count').textContent = team.length;
  document.querySelector('#team-count-badge').textContent = team.length;

  // Met à jour l'apparence des cartes Pokémon.
  document.querySelectorAll('.card').forEach(card => {
    const id = Number(card.dataset.id);
    card.classList.toggle('card-in-team', isInTeam(id));
  });

  // Désactive le bouton du formulaire si l'équipe est vide.
  document.querySelector('#team-form button').disabled = team.length === 0;

  // Récupère les Pokémon correspondant aux identifiants de l'équipe.
  const members = team
    .map(id => allPokemons.find(pokemon => pokemon.id === id))
    .filter(Boolean);

  // Reconstruit les emplacements de l'équipe.
  const slots = document.querySelector('#team-slots');
  slots.replaceChildren();

  members.forEach(pokemon => {
    slots.append(createSlot(pokemon));
  });

  // Complète avec des emplacements vides jusqu'à six.
  for (let i = members.length; i < TEAM_MAX; i++) {
    slots.append(createEmptySlot());
  }

  renderSummary(members);
}

// Initialise les événements de l'équipe.
function setupTeam() {
  // Ajouter ou retirer un Pokémon depuis sa fiche.
  document.querySelector('#team-toggle').addEventListener('click', () => {
    if (!currentPokemon) return;

    if (isInTeam(currentPokemon.id)) {
      removeFromTeam(currentPokemon.id);
      renderTeam();
      updateTeamButton(currentPokemon);
    } else {
      const result = addToTeam(currentPokemon.id);

      renderTeam();
      updateTeamButton(currentPokemon);
      showDetailMessage(result.message);
    }
  });

  // Retirer un Pokémon depuis la page Mon équipe.
  document.querySelector('#team-slots').addEventListener('click', event => {
    const button = event.target.closest('.slot-remove');

    if (!button) return;

    const id = Number(button.dataset.id);

    removeFromTeam(id);
    renderTeam();
  });

  // Empêche le rechargement de la page lors de la soumission.
  document.querySelector('#team-form').addEventListener('submit', event => {
    event.preventDefault();
  });

  renderTeam();
}

// Crée un emplacement contenant un Pokémon.
function createSlot(pokemon) {
  const slot = document.createElement('li');
  slot.className = 'slot';

  const image = document.createElement('img');
  image.className = 'slot-image';
  image.src = pokemon.image;
  image.alt = pokemon.name;

  const text = document.createElement('div');
  text.className = 'slot-text';

  const number = document.createElement('span');
  number.className = 'slot-number';
  number.textContent = `#${pokemon.number}`;

  const name = document.createElement('span');
  name.className = 'slot-name';
  name.textContent = pokemon.name;

  const type = document.createElement('span');
  type.className = 'type-pill slot-type';

  if (pokemon.types.length > 0) {
    type.dataset.type = pokemon.types[0].key;
    type.textContent = pokemon.types[0].label;
  }

  text.append(number, name, type);

  const removeButton = document.createElement('button');
  removeButton.className = 'slot-remove';
  removeButton.type = 'button';
  removeButton.dataset.id = pokemon.id;
  removeButton.textContent = '×';
  removeButton.setAttribute(
    'aria-label',
    `Retirer ${pokemon.name} de l'équipe`
  );

  slot.append(image, text, removeButton);

  return slot;
}

// Crée un emplacement vide.
function createEmptySlot() {
  const slot = document.createElement('li');

  slot.className = 'slot slot-empty';
  slot.textContent = 'Emplacement libre';

  return slot;
}

// Génère le résumé de l'équipe.
function renderSummary(members) {
  const summary = document.querySelector('#team-summary');

  if (members.length === 0) {
    summary.innerHTML = `
      <p class="summary-empty">
        Ajoutez des Pokémon depuis leur fiche : le résumé apparaîtra ici.
      </p>
    `;
    return;
  }

  // Récupère les types uniques de l'équipe.
  const uniqueTypes = [];

  members.forEach(pokemon => {
    pokemon.types.forEach(type => {
      const alreadyExists = uniqueTypes.some(
        existingType => existingType.key === type.key
      );

      if (!alreadyExists) {
        uniqueTypes.push(type);
      }
    });
  });

  // Calcule la moyenne du total des statistiques.
  const totalStats = members.map(pokemon =>
    pokemon.stats.reduce((total, stat) => total + stat.value, 0)
  );

  const average = Math.round(
    totalStats.reduce((sum, total) => sum + total, 0) / members.length
  );

  // Crée la liste des types.
  const typesList = document.createElement('ul');
  typesList.className = 'summary-types';

  uniqueTypes.forEach(type => {
    const pill = document.createElement('li');

    pill.className = 'type-pill';
    pill.dataset.type = type.key;
    pill.textContent = type.label;

    typesList.append(pill);
  });

  // Crée le paragraphe de moyenne.
  const averageParagraph = document.createElement('p');
  averageParagraph.className = 'summary-empty';
  averageParagraph.append('Moyenne du total des statistiques : ');

  const strong = document.createElement('strong');
  strong.textContent = average;

  averageParagraph.append(strong);

  summary.replaceChildren(typesList, averageParagraph);
}