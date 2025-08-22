// MovieDetailsModal component
function MovieDetailsModal({ isOpen, movie, onClose }) {
  // If modal is not open or no movie is provided, don't render anything
  if (!isOpen || !movie) return null;

  // State for active tab in the modal
  const [activeTab, setActiveTab] = React.useState('overview');

  // Handle click on the backdrop to close the modal
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Format runtime (assuming minutes)
  const formatRuntime = (minutes) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  // Format release date
  const formatReleaseDate = (date) => {
    if (!date) return movie.year.toString();
    return date;
  };

  // Get phase color
  const getPhaseColor = (phase) => {
    const phaseColors = {
      1: 'var(--avengers-red)',
      2: 'var(--avengers-gold)',
      3: 'var(--avengers-blue)',
      4: 'var(--avengers-purple)'
    };

    return phaseColors[phase] || 'var(--avengers-red)';
  };

  // Get relevant characters for this movie
  const getRelevantCharacters = () => {
    if (movie.mainCharacters) {
      return charactersData.filter((char) =>
      movie.mainCharacters.includes(char.name)
      ).concat(
        additionalCharactersData.filter((char) =>
        movie.mainCharacters.includes(char.name)
        )
      );
    }
    // Fallback to showing some characters
    return charactersData.slice(0, 4);
  };

  return (
    <div
      data-name="movie-details-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-sm overflow-y-auto py-6"
      onClick={handleBackdropClick} data-id="qdzxyjb5m" data-path="components/MovieDetailsModal.js">

      <div
        data-name="movie-details-modal-content"
        className="relative max-w-6xl w-full mx-4 bg-gray-900 rounded-lg shadow-2xl modal-entrance overflow-hidden"
        style={{ maxHeight: 'calc(100vh - 40px)' }} data-id="cgrqyxlmq" data-path="components/MovieDetailsModal.js">

        {/* Close button */}
        <button
          data-name="modal-close-button"
          className="absolute top-4 right-4 z-50 text-white bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-70 transition-all duration-300"
          onClick={onClose} data-id="fkkepgmw1" data-path="components/MovieDetailsModal.js">

          <i className="fas fa-times text-xl" data-id="gp9ljer0u" data-path="components/MovieDetailsModal.js"></i>
        </button>
        
        {/* Movie backdrop */}
        <div
          data-name="movie-backdrop"
          className="w-full h-80 md:h-96 relative" data-id="zoeofnhvc" data-path="components/MovieDetailsModal.js">

          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${movie.poster})`,
              filter: 'blur(2px) brightness(0.5)',
              backgroundSize: 'cover',
              backgroundPosition: 'center top'
            }} data-id="01wupcsu4" data-path="components/MovieDetailsModal.js">
          </div>
          
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" data-id="nhf31lac1" data-path="components/MovieDetailsModal.js">
          </div>
          
          {/* Movie info overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex flex-col md:flex-row items-start md:items-end" data-id="nc5ooo96d" data-path="components/MovieDetailsModal.js">
            {/* Movie poster */}
            <div
              data-name="movie-poster-container"
              className="hidden md:block w-48 h-72 rounded-lg overflow-hidden shadow-lg border-2 border-gray-800 mr-8 flex-shrink-0 transform -translate-y-10" data-id="bp6epkuvi" data-path="components/MovieDetailsModal.js">

              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover"
                data-name="movie-poster-detail" data-id="xyw6jlnfb" data-path="components/MovieDetailsModal.js" />

            </div>
            
            {/* Movie title and basic info */}
            <div className="flex-grow" data-id="2q26vl0dy" data-path="components/MovieDetailsModal.js">
              <div
                data-name="movie-phase-badge"
                className="inline-block px-3 py-1 rounded-full text-sm font-bold mb-4"
                style={{ backgroundColor: getPhaseColor(movie.phase) }} data-id="rbx7garyz" data-path="components/MovieDetailsModal.js">

                Phase {movie.phase}
              </div>
              
              <h2
                data-name="movie-title-detail"
                className="text-3xl md:text-4xl font-bold text-white mb-2" data-id="4p71i7lkr" data-path="components/MovieDetailsModal.js">

                {movie.title}
              </h2>
              
              <div
                data-name="movie-meta"
                className="flex flex-wrap items-center text-sm text-gray-400 mb-4 gap-4" data-id="3tph321gc" data-path="components/MovieDetailsModal.js">

                <span data-name="movie-year-detail" data-id="ehzrooogh" data-path="components/MovieDetailsModal.js">{movie.year}</span>
                <span className="hidden md:inline" data-id="j00pnb102" data-path="components/MovieDetailsModal.js">•</span>
                <span data-name="movie-runtime-detail" data-id="e348yztne" data-path="components/MovieDetailsModal.js">{formatRuntime(movie.runtime || 120)}</span>
                <span className="hidden md:inline" data-id="xmawcczsj" data-path="components/MovieDetailsModal.js">•</span>
                <div className="flex items-center" data-id="7sb3vr9zp" data-path="components/MovieDetailsModal.js">
                  <i className="fas fa-star text-yellow-400 mr-1" data-id="m3h582wpg" data-path="components/MovieDetailsModal.js"></i>
                  <span className="text-white font-bold" data-id="k25ctb5o1" data-path="components/MovieDetailsModal.js">{movie.rating.toFixed(1)}</span>
                  <span className="text-gray-400 ml-1" data-id="okdyhd9n1" data-path="components/MovieDetailsModal.js">/10</span>
                </div>
              </div>
              
              <div
                data-name="movie-actions"
                className="flex flex-wrap gap-4 mt-4" data-id="k3njx7pra" data-path="components/MovieDetailsModal.js">

                <a
                  href={movie.trailer}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-name="movie-trailer-link"
                  className="bg-avengers-red hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full flex items-center gap-2 transition-all duration-300" data-id="fiiyh3ug8" data-path="components/MovieDetailsModal.js">

                  <i className="fas fa-play" data-id="hngas5mwj" data-path="components/MovieDetailsModal.js"></i> Watch Trailer
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(`Check out ${movie.title} (${movie.year}) - ${movie.description.substring(0, 100)}...`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-name="movie-share-button"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full flex items-center gap-2 transition-all duration-300" data-id="apxalbjje" data-path="components/MovieDetailsModal.js">

                  <i className="fab fa-facebook-f" data-id="1rpdytwnb" data-path="components/MovieDetailsModal.js"></i> Share on Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Tabs navigation */}
        <div
          data-name="movie-tabs-navigation"
          className="sticky top-0 z-30 bg-gray-900 border-b border-gray-800 px-6 md:px-10 py-4 flex space-x-6 overflow-x-auto scrollbar-thin" data-id="u5slgcp47" data-path="components/MovieDetailsModal.js">

          <button
            data-name="tab-overview"
            className={`whitespace-nowrap pb-2 px-1 font-medium transition-colors duration-300 ${activeTab === 'overview' ? 'text-avengers-red border-b-2 border-avengers-red' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('overview')} data-id="d5koccbae" data-path="components/MovieDetailsModal.js">

            Overview
          </button>
          <button
            data-name="tab-characters"
            className={`whitespace-nowrap pb-2 px-1 font-medium transition-colors duration-300 ${activeTab === 'characters' ? 'text-avengers-red border-b-2 border-avengers-red' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('characters')} data-id="7hffkwhbg" data-path="components/MovieDetailsModal.js">

            Characters
          </button>
          <button
            data-name="tab-gallery"
            className={`whitespace-nowrap pb-2 px-1 font-medium transition-colors duration-300 ${activeTab === 'gallery' ? 'text-avengers-red border-b-2 border-avengers-red' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('gallery')} data-id="9u2akw51q" data-path="components/MovieDetailsModal.js">

            Gallery
          </button>
          <button
            data-name="tab-related"
            className={`whitespace-nowrap pb-2 px-1 font-medium transition-colors duration-300 ${activeTab === 'related' ? 'text-avengers-red border-b-2 border-avengers-red' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('related')} data-id="ud49df0sg" data-path="components/MovieDetailsModal.js">

            Related Movies
          </button>
        </div>
        
        {/* Scrollable content area - Fixed with explicit overflow-y-auto and height */}
        <div
          data-name="movie-details-scrollable-content"
          className="modal-scrollable scrollbar-thin overflow-y-auto bg-gray-900"
          style={{ maxHeight: 'calc(100vh - 350px)' }} data-id="faubzbsbq" data-path="components/MovieDetailsModal.js">

          
        {/* Overview Tab Content */}
        {activeTab === 'overview' &&
          <div
            data-name="movie-details-content"
            className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8" data-id="rrrpag44p" data-path="components/MovieDetailsModal.js">

          {/* Main content - synopsis */}
          <div
              data-name="movie-main-content"
              className="md:col-span-2" data-id="ley05f6lg" data-path="components/MovieDetailsModal.js">

            <h3
                data-name="movie-synopsis-title"
                className="text-xl font-bold text-white mb-4 flex items-center" data-id="ucil9r0er" data-path="components/MovieDetailsModal.js">

              <i className="fas fa-film text-avengers-red mr-2" data-id="eocexefqr" data-path="components/MovieDetailsModal.js"></i> Synopsis
            </h3>
            
            <p
                data-name="movie-full-description"
                className="text-gray-300 mb-8 leading-relaxed" data-id="m0z4qqqmo" data-path="components/MovieDetailsModal.js">

              {movie.description}
            </p>
            
            <h3
                data-name="movie-director-title"
                className="text-xl font-bold text-white mb-4 flex items-center" data-id="wgqz7i08t" data-path="components/MovieDetailsModal.js">

              <i className="fas fa-video text-avengers-blue mr-2" data-id="a3cd5oek6" data-path="components/MovieDetailsModal.js"></i> Director
            </h3>
            
            <p
                data-name="movie-director-detail"
                className="text-gray-300 mb-8" data-id="e6hac5ync" data-path="components/MovieDetailsModal.js">

              {movie.director}
            </p>
            
            {/* Key moments section */}
            <h3
                data-name="movie-key-moments-title"
                className="text-xl font-bold text-white mb-4 flex items-center" data-id="m2mnok7f2" data-path="components/MovieDetailsModal.js">

              <i className="fas fa-star text-avengers-gold mr-2" data-id="8aacrmwkm" data-path="components/MovieDetailsModal.js"></i> Key Moments
            </h3>
            
            <div
                data-name="movie-key-moments"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8" data-id="980bvz045" data-path="components/MovieDetailsModal.js">

              {/* Generate some key moments based on the movie */}
              <div
                  data-name="key-moment-1"
                  className="bg-gray-800 p-4 rounded-lg" data-id="mevmey7up" data-path="components/MovieDetailsModal.js">

                <h4 className="font-bold text-white mb-2" data-id="aabyudw65" data-path="components/MovieDetailsModal.js">Character Development</h4>
                <p className="text-gray-400 text-sm" data-id="2rcz6xocg" data-path="components/MovieDetailsModal.js">Significant character arcs and emotional moments that define the story.</p>
              </div>
              
              <div
                  data-name="key-moment-2"
                  className="bg-gray-800 p-4 rounded-lg" data-id="zjqrkf9fs" data-path="components/MovieDetailsModal.js">

                <h4 className="font-bold text-white mb-2" data-id="ptfgfxvj1" data-path="components/MovieDetailsModal.js">Action Sequences</h4>
                <p className="text-gray-400 text-sm" data-id="k6vj8yoag" data-path="components/MovieDetailsModal.js">Epic battles and stunning visual effects that showcase the heroes' abilities.</p>
              </div>
              
              <div
                  data-name="key-moment-3"
                  className="bg-gray-800 p-4 rounded-lg" data-id="ispfwqu81" data-path="components/MovieDetailsModal.js">

                <h4 className="font-bold text-white mb-2" data-id="l8c3dgqbv" data-path="components/MovieDetailsModal.js">Plot Twists</h4>
                <p className="text-gray-400 text-sm" data-id="7fv8pyo9o" data-path="components/MovieDetailsModal.js">Surprising revelations that change the course of the Marvel Cinematic Universe.</p>
              </div>
              
              <div
                  data-name="key-moment-4"
                  className="bg-gray-800 p-4 rounded-lg" data-id="ibe2ja7zm" data-path="components/MovieDetailsModal.js">

                <h4 className="font-bold text-white mb-2" data-id="p27bzajpx" data-path="components/MovieDetailsModal.js">Easter Eggs</h4>
                <p className="text-gray-400 text-sm" data-id="f6li1qjtn" data-path="components/MovieDetailsModal.js">Hidden references and connections to the broader Marvel universe.</p>
              </div>
            </div>
          </div>
          
          {/* Sidebar content */}
          <div
              data-name="movie-sidebar"
              className="md:border-l md:border-gray-800 md:pl-8" data-id="tt1ux1rxf" data-path="components/MovieDetailsModal.js">

            {/* Movie details */}
            <h3
                data-name="movie-details-title"
                className="text-xl font-bold text-white mb-4 flex items-center" data-id="b4vwdo1hq" data-path="components/MovieDetailsModal.js">

              <i className="fas fa-info-circle text-avengers-blue mr-2" data-id="6m4xfjth5" data-path="components/MovieDetailsModal.js"></i> Movie Details
            </h3>
            
            <ul className="space-y-4 mb-8" data-id="nwk5nuozc" data-path="components/MovieDetailsModal.js">
              <li
                  data-name="movie-release-date"
                  className="flex flex-col" data-id="dc1o2ducn" data-path="components/MovieDetailsModal.js">

                <span className="text-gray-400 text-sm" data-id="8m7slz46b" data-path="components/MovieDetailsModal.js">Release Date</span>
                <span className="text-white" data-id="91dpn9uf3" data-path="components/MovieDetailsModal.js">{movie.year}</span>
              </li>
              
              <li
                  data-name="movie-mcu-phase"
                  className="flex flex-col" data-id="1xrc2279b" data-path="components/MovieDetailsModal.js">

                <span className="text-gray-400 text-sm" data-id="qqltnqben" data-path="components/MovieDetailsModal.js">MCU Phase</span>
                <span className="text-white" data-id="akp8vjnkk" data-path="components/MovieDetailsModal.js">Phase {movie.phase}</span>
              </li>
              
              <li
                  data-name="movie-chronology"
                  className="flex flex-col" data-id="4mon7qbmb" data-path="components/MovieDetailsModal.js">

                <span className="text-gray-400 text-sm" data-id="8prwirk60" data-path="components/MovieDetailsModal.js">MCU Chronology</span>
                <span className="text-white" data-id="l0d1aw54y" data-path="components/MovieDetailsModal.js">#{movie.id}</span>
              </li>
              
              <li
                  data-name="movie-rating-detail"
                  className="flex flex-col" data-id="8nai52w0r" data-path="components/MovieDetailsModal.js">

                <span className="text-gray-400 text-sm" data-id="bw0z21e0v" data-path="components/MovieDetailsModal.js">Rating</span>
                <div className="flex items-center" data-id="v90iepsfb" data-path="components/MovieDetailsModal.js">
                  <i className="fas fa-star text-yellow-400 mr-1" data-id="yeqx7lx43" data-path="components/MovieDetailsModal.js"></i>
                  <span className="text-white" data-id="8eqvy3k34" data-path="components/MovieDetailsModal.js">{movie.rating.toFixed(1)}/10</span>
                </div>
              </li>
            </ul>
            
            {/* Featured characters */}
            <h3
                data-name="featured-characters-title"
                className="text-xl font-bold text-white mb-4 flex items-center" data-id="6oowsvgf2" data-path="components/MovieDetailsModal.js">

              <i className="fas fa-users text-avengers-red mr-2" data-id="6kyv11s0y" data-path="components/MovieDetailsModal.js"></i> Featured Characters
            </h3>
            
            <div
                data-name="featured-characters"
                className="grid grid-cols-2 gap-4 mb-8" data-id="bmm1yorow" data-path="components/MovieDetailsModal.js">

              {/* Generate some featured characters based on the movie */}
              {/* We'll show a subset of characters that might appear in this movie */}
              {charactersData.slice(0, 4).map((character) =>
                <div
                  key={character.id}
                  data-name={`featured-character-${character.id}`}
                  className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-colors duration-300 cursor-pointer" data-id="x6g4h5y63" data-path="components/MovieDetailsModal.js">

                  <div className="h-24 overflow-hidden" data-id="v955xn9xi" data-path="components/MovieDetailsModal.js">
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-full h-full object-cover object-top" data-id="4vy204mdl" data-path="components/MovieDetailsModal.js" />

                  </div>
                  <div className="p-2 text-center" data-id="a5xtug09g" data-path="components/MovieDetailsModal.js">
                    <h4 className="text-white text-sm font-medium" data-id="ycfxgtcgn" data-path="components/MovieDetailsModal.js">{character.name}</h4>
                  </div>
                </div>
                )}
            </div>
            
            {/* Related movies */}
            <h3
                data-name="related-movies-title"
                className="text-xl font-bold text-white mb-4 flex items-center" data-id="9im07d1cm" data-path="components/MovieDetailsModal.js">

              <i className="fas fa-film text-avengers-gold mr-2" data-id="6st2jqgg3" data-path="components/MovieDetailsModal.js"></i> Related Movies
            </h3>
            
            <ul
                data-name="related-movies-list"
                className="space-y-3" data-id="qoo8syzly" data-path="components/MovieDetailsModal.js">

              {/* Show movies from the same phase */}
              {moviesData.
                filter((m) => m.phase === movie.phase && m.id !== movie.id).
                slice(0, 3).
                map((relatedMovie) =>
                <li
                  key={relatedMovie.id}
                  data-name={`related-movie-${relatedMovie.id}`}
                  className="flex items-center gap-3 bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors duration-300 cursor-pointer" data-id="8bhqbi0ub" data-path="components/MovieDetailsModal.js">

                    <img
                    src={relatedMovie.poster}
                    alt={relatedMovie.title}
                    className="w-12 h-16 object-cover rounded" data-id="knrhzvd09" data-path="components/MovieDetailsModal.js" />

                    <div data-id="epor7kwv4" data-path="components/MovieDetailsModal.js">
                      <h4 className="text-white text-sm font-medium" data-id="uhxnb4wpz" data-path="components/MovieDetailsModal.js">{relatedMovie.title}</h4>
                      <p className="text-gray-400 text-xs" data-id="2joa4oiwj" data-path="components/MovieDetailsModal.js">{relatedMovie.year}</p>
                    </div>
                  </li>
                )}
            </ul>
          </div>
        </div>
          }
        
        {/* Characters Tab Content */}
        {activeTab === 'characters' &&
          <div
            data-name="movie-characters-content"
            className="p-6 md:p-10" data-id="bkqnvpnq3" data-path="components/MovieDetailsModal.js">

            <h2
              data-name="characters-tab-title"
              className="text-2xl font-bold text-white mb-6 flex items-center" data-id="7cvdv0aoi" data-path="components/MovieDetailsModal.js">

              <i className="fas fa-users text-avengers-red mr-3" data-id="efxllo09e" data-path="components/MovieDetailsModal.js"></i> Characters in {movie.title}
            </h2>
            
            <div
              data-name="characters-grid"
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" data-id="o9kkx8n79" data-path="components/MovieDetailsModal.js">

              {getRelevantCharacters().map((character) =>
              <div
                key={character.id}
                data-name={`character-card-${character.id}`}
                className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg cursor-pointer" data-id="0tw4uv2a4" data-path="components/MovieDetailsModal.js">

                  <div className="h-48 overflow-hidden" data-id="86sgthkpj" data-path="components/MovieDetailsModal.js">
                    <img
                    src={character.image}
                    alt={character.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-110"
                    data-name={`character-image-${character.id}`} data-id="u3qj40ugj" data-path="components/MovieDetailsModal.js" />

                  </div>
                  <div className="p-4" data-id="hl9ckf11b" data-path="components/MovieDetailsModal.js">
                    <h3
                    data-name={`character-name-${character.id}`}
                    className="text-lg font-bold text-white mb-1" data-id="xgd9ijdaz" data-path="components/MovieDetailsModal.js">

                      {character.name}
                    </h3>
                    <p
                    data-name={`character-real-name-${character.id}`}
                    className="text-sm text-gray-400" data-id="u783vs4jl" data-path="components/MovieDetailsModal.js">

                      {character.realName}
                    </p>
                    <p
                    data-name={`character-portrayed-${character.id}`}
                    className="text-xs text-gray-500 mt-2" data-id="b2pavy1fb" data-path="components/MovieDetailsModal.js">

                      Portrayed by: {character.portrayed}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          }
        
        {/* Gallery Tab Content */}
        {activeTab === 'gallery' &&
          <div
            data-name="movie-gallery-content"
            className="p-6 md:p-10" data-id="28u72zobj" data-path="components/MovieDetailsModal.js">

            <h2
              data-name="gallery-tab-title"
              className="text-2xl font-bold text-white mb-6 flex items-center" data-id="x228a37tq" data-path="components/MovieDetailsModal.js">

              <i className="fas fa-images text-avengers-gold mr-3" data-id="un7ng0g0h" data-path="components/MovieDetailsModal.js"></i> {movie.title} Gallery
            </h2>
            
            <div
              data-name="gallery-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-id="zw81u9k8e" data-path="components/MovieDetailsModal.js">

              {/* Main poster as first gallery item */}
              <div
                data-name="gallery-item-poster"
                className="relative group cursor-pointer rounded-lg overflow-hidden" data-id="c1vy45psl" data-path="components/MovieDetailsModal.js">

                <img
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" data-id="cl09ypyr9" data-path="components/MovieDetailsModal.js" />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4" data-id="8wlr9ysew" data-path="components/MovieDetailsModal.js">
                  <p className="text-white font-medium" data-id="zxfjrknup" data-path="components/MovieDetailsModal.js">Official Poster</p>
                </div>
              </div>
              
              {/* Placeholder gallery items - in a real app, these would come from the movie data */}
              <div
                data-name="gallery-item-1"
                className="relative group cursor-pointer bg-gray-800 rounded-lg overflow-hidden" data-id="zetjoscqy" data-path="components/MovieDetailsModal.js">

                <div className="w-full h-64 flex items-center justify-center" data-id="dw4txuqar" data-path="components/MovieDetailsModal.js">
                  <i className="fas fa-film text-5xl text-gray-600" data-id="yw4rllv0a" data-path="components/MovieDetailsModal.js"></i>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-100 flex items-end p-4" data-id="c1ykhsbzf" data-path="components/MovieDetailsModal.js">
                  <p className="text-white font-medium" data-id="ehwbmq4ws" data-path="components/MovieDetailsModal.js">Scene from {movie.title}</p>
                </div>
              </div>
              
              <div
                data-name="gallery-item-2"
                className="relative group cursor-pointer bg-gray-800 rounded-lg overflow-hidden" data-id="6zjiadlfu" data-path="components/MovieDetailsModal.js">

                <div className="w-full h-64 flex items-center justify-center" data-id="ulikffmoa" data-path="components/MovieDetailsModal.js">
                  <i className="fas fa-camera text-5xl text-gray-600" data-id="66j2wx5tc" data-path="components/MovieDetailsModal.js"></i>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-100 flex items-end p-4" data-id="0mzzl2nhk" data-path="components/MovieDetailsModal.js">
                  <p className="text-white font-medium" data-id="kmkdkta9e" data-path="components/MovieDetailsModal.js">Behind the Scenes</p>
                </div>
              </div>
            </div>
          </div>
          }
        
        {/* Related Movies Tab Content */}
        {activeTab === 'related' &&
          <div
            data-name="movie-related-content"
            className="p-6 md:p-10" data-id="ehtpyem3y" data-path="components/MovieDetailsModal.js">

            <h2
              data-name="related-tab-title"
              className="text-2xl font-bold text-white mb-6 flex items-center" data-id="dlin23tco" data-path="components/MovieDetailsModal.js">

              <i className="fas fa-film text-avengers-blue mr-3" data-id="4k9l56f4n" data-path="components/MovieDetailsModal.js"></i> Related to {movie.title}
            </h2>
            
            <div className="mb-8" data-id="zq8shlfc1" data-path="components/MovieDetailsModal.js">
              <h3
                data-name="same-phase-title"
                className="text-xl font-bold text-white mb-4 flex items-center" data-id="d7glp4gkp" data-path="components/MovieDetailsModal.js">

                <i className="fas fa-layer-group text-avengers-gold mr-2" data-id="uncehgzx6" data-path="components/MovieDetailsModal.js"></i> Same Phase
              </h3>
              
              <div
                data-name="same-phase-movies"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-id="a3b3m00pf" data-path="components/MovieDetailsModal.js">

                {moviesData.
                filter((m) => m.phase === movie.phase && m.id !== movie.id).
                slice(0, 3).
                map((relatedMovie) =>
                <div
                  key={relatedMovie.id}
                  data-name={`related-movie-card-${relatedMovie.id}`}
                  className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-all duration-300 cursor-pointer flex" data-id="iy7tu3m9w" data-path="components/MovieDetailsModal.js">

                      <img
                    src={relatedMovie.poster}
                    alt={relatedMovie.title}
                    className="w-24 h-36 object-cover" data-id="b0y453m3f" data-path="components/MovieDetailsModal.js" />

                      <div className="p-4 flex flex-col justify-between flex-grow" data-id="la8rwy4iw" data-path="components/MovieDetailsModal.js">
                        <div data-id="fre7pj7vx" data-path="components/MovieDetailsModal.js">
                          <h4 className="text-white font-bold mb-1" data-id="syjf55590" data-path="components/MovieDetailsModal.js">{relatedMovie.title}</h4>
                          <p className="text-gray-400 text-sm" data-id="qtsxjmiu2" data-path="components/MovieDetailsModal.js">{relatedMovie.year}</p>
                        </div>
                        <div className="flex items-center mt-2" data-id="seiidtmw1" data-path="components/MovieDetailsModal.js">
                          <i className="fas fa-star text-yellow-400 mr-1 text-sm" data-id="46fiklya6" data-path="components/MovieDetailsModal.js"></i>
                          <span className="text-white text-sm" data-id="ryfyk7e02" data-path="components/MovieDetailsModal.js">{relatedMovie.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                )}
              </div>
            </div>
            
            <div data-id="l5h5j5hu4" data-path="components/MovieDetailsModal.js">
              <h3
                data-name="chronology-title"
                className="text-xl font-bold text-white mb-4 flex items-center" data-id="gp7gmqqu6" data-path="components/MovieDetailsModal.js">

                <i className="fas fa-clock text-avengers-red mr-2" data-id="fkw2s4xo8" data-path="components/MovieDetailsModal.js"></i> MCU Timeline
              </h3>
              
              <div
                data-name="timeline-visualization"
                className="relative py-8 px-4 border-l-2 border-gray-800" data-id="pt0w4a9w4" data-path="components/MovieDetailsModal.js">

                {moviesData.
                filter((m) => Math.abs(m.id - movie.id) <= 2 && m.id !== movie.id).
                sort((a, b) => a.id - b.id).
                map((timelineMovie, index) =>
                <div
                  key={timelineMovie.id}
                  data-name={`timeline-item-${timelineMovie.id}`}
                  className={`mb-6 ml-6 relative ${timelineMovie.id === movie.id ? 'opacity-100' : 'opacity-80'}`} data-id="hkodqcd6g" data-path="components/MovieDetailsModal.js">

                      <div
                    className="absolute -left-10 w-4 h-4 rounded-full"
                    style={{
                      backgroundColor: getPhaseColor(timelineMovie.phase),
                      top: '6px'
                    }} data-id="m25mpjg3u" data-path="components/MovieDetailsModal.js">
                  </div>
                      <div className="flex items-start" data-id="gjhgcqokr" data-path="components/MovieDetailsModal.js">
                        <div className="mr-4 text-sm text-gray-500" data-id="xu5n8g2t0" data-path="components/MovieDetailsModal.js">{timelineMovie.year}</div>
                        <div data-id="wtfsfdf5g" data-path="components/MovieDetailsModal.js">
                          <h4 className="text-white font-medium" data-id="wywt4rn1f" data-path="components/MovieDetailsModal.js">{timelineMovie.title}</h4>
                          <p className="text-gray-400 text-sm mt-1" data-id="qnb97beft" data-path="components/MovieDetailsModal.js">Phase {timelineMovie.phase}</p>
                        </div>
                      </div>
                    </div>
                )}
              </div>
            </div>
          </div>
          }
        </div>
      </div>
    </div>);

}