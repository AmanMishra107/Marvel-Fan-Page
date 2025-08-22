// CharacterCard component
function CharacterCard({ character }) {
  const [showDetails, setShowDetails] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);

  // Character-specific color mapping
  const getCharacterColor = (name) => {
    const colorMap = {
      'Iron Man': 'rgba(229, 62, 62, 0.8)',
      'Captain America': 'rgba(59, 130, 246, 0.8)',
      'Thor': 'rgba(245, 158, 11, 0.8)',
      'Hulk': 'rgba(16, 185, 129, 0.8)',
      'Black Widow': 'rgba(220, 38, 38, 0.8)',
      'Hawkeye': 'rgba(124, 58, 237, 0.8)'
    };

    return colorMap[name] || 'rgba(107, 114, 128, 0.8)';
  };

  const characterColor = getCharacterColor(character.name);

  return (
    <div
      data-name={`character-card-${character.id}`}
      className="character-card relative rounded-lg overflow-hidden shadow-lg"
      style={{ height: '450px' }} data-id="tt02j5hh9" data-path="components/CharacterCard.js">

      {/* Character image */}
      <div
        className="absolute inset-0 z-0 cursor-pointer"
        onClick={() => setModalOpen(true)} data-id="gsqy81tvc" data-path="components/CharacterCard.js">

        <img
          src={character.image}
          alt={character.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          data-name={`character-image-${character.id}`} data-id="dv3kpa9ta" data-path="components/CharacterCard.js" />

      </div>
      
      {/* Gradient overlay */}
      <div
        data-name={`character-overlay-${character.id}`}
        className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/60 to-transparent" data-id="kzex40cq7" data-path="components/CharacterCard.js">
      </div>
      
      {/* Character info */}
      <div
        data-name={`character-info-${character.id}`}
        className="absolute bottom-0 left-0 right-0 p-6 z-20 transform transition-transform duration-300"
        style={{ transform: showDetails ? 'translateY(-70%)' : 'translateY(0)' }} data-id="hceeevpgq" data-path="components/CharacterCard.js">

        <h3
          data-name={`character-name-${character.id}`}
          className="text-2xl font-bold text-white mb-1"
          style={{ textShadow: `0 2px 10px ${characterColor}` }} data-id="3v201woat" data-path="components/CharacterCard.js">

          {character.name}
        </h3>
        
        <p
          data-name={`character-real-name-${character.id}`}
          className="text-gray-300 mb-3" data-id="00h4dbzpi" data-path="components/CharacterCard.js">

          {character.realName}
        </p>
        
        <p
          data-name={`character-portrayed-${character.id}`}
          className="text-sm text-gray-400 mb-4" data-id="c0z4cr8me" data-path="components/CharacterCard.js">

          Portrayed by: <span className="text-white" data-id="d64afu2se" data-path="components/CharacterCard.js">{character.portrayed}</span>
        </p>
        
        <button
          data-name={`character-details-toggle-${character.id}`}
          className="text-white bg-opacity-30 bg-white px-4 py-2 rounded-full text-sm flex items-center gap-2 hover:bg-opacity-40 transition-all duration-300"
          onClick={() => setShowDetails(!showDetails)} data-id="5jmdmnwy3" data-path="components/CharacterCard.js">

          {showDetails ?
          <>
              <i className="fas fa-chevron-down" data-id="m8neb7tn5" data-path="components/CharacterCard.js"></i> Hide Details
            </> :

          <>
              <i className="fas fa-chevron-up" data-id="cmoy0guy3" data-path="components/CharacterCard.js"></i> View Details
            </>
          }
        </button>
      </div>
      
      {/* Extended character details */}
      <div
        data-name={`character-extended-info-${character.id}`}
        className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-black bg-opacity-80 transform transition-all duration-300"
        style={{
          height: '70%',
          opacity: showDetails ? 1 : 0,
          visibility: showDetails ? 'visible' : 'hidden',
          borderTop: `3px solid ${characterColor}`
        }} data-id="d0x2cp98p" data-path="components/CharacterCard.js">

        {/* Close button */}
        <button
          data-name={`character-details-close-${character.id}`}
          className="absolute top-3 right-3 text-white bg-opacity-30 bg-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-opacity-50 transition-all duration-300 z-30"
          onClick={() => setShowDetails(false)} data-id="mqwdc4kab" data-path="components/CharacterCard.js">

          <i className="fas fa-times" data-id="j7jy5mskv" data-path="components/CharacterCard.js"></i>
        </button>
        
        {/* Scrollable content container */}
        <div
          data-name={`character-details-content-${character.id}`}
          className="h-full overflow-y-auto pr-2 scrollbar-thin"
          style={{ maxHeight: 'calc(100% - 10px)' }} data-id="oq6ybq5ej" data-path="components/CharacterCard.js">

        <h4
            data-name={`character-bio-title-${character.id}`}
            className="text-lg font-bold text-white mb-3" data-id="9bvw93z6d" data-path="components/CharacterCard.js">

          Biography
        </h4>
        
        <p
            data-name={`character-description-${character.id}`}
            className="text-gray-300 text-sm mb-4" data-id="z5g6yk24v" data-path="components/CharacterCard.js">

          {character.description}
        </p>
        
        <h4
            data-name={`character-powers-title-${character.id}`}
            className="text-lg font-bold text-white mb-2" data-id="rix7yc4sl" data-path="components/CharacterCard.js">

          Powers & Abilities
        </h4>
        
        <ul
            data-name={`character-powers-list-${character.id}`}
            className="text-gray-300 text-sm mb-4" data-id="5qyebs74g" data-path="components/CharacterCard.js">

          {character.powers.map((power, index) =>
            <li
              key={index}
              className="mb-1 flex items-start"
              data-name={`character-power-${index}-${character.id}`} data-id="jt31ezyih" data-path="components/CharacterCard.js">

              <i className="fas fa-circle text-xs mt-1.5 mr-2" style={{ color: characterColor }} data-id="izmc3f0c4" data-path="components/CharacterCard.js"></i>
              {power}
            </li>
            )}
        </ul>
        
        <div
            data-name={`character-first-appearance-${character.id}`}
            className="text-sm text-gray-400" data-id="1iafyi6ot" data-path="components/CharacterCard.js">

          First MCU Appearance: <span className="text-white" data-id="jtpx2d74f" data-path="components/CharacterCard.js">{character.firstAppearance}</span>
        </div>
        </div>
      </div>
      
      {/* Character Image Modal */}
      <ImageModal
        isOpen={modalOpen}
        image={character.image}
        name={character.name}
        onClose={() => setModalOpen(false)} />

    </div>);

}