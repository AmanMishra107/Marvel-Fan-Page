// MovieCard component
function MovieCard({ movie, onViewDetails }) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      data-name={`movie-card-${movie.id}`}
      className="movie-card bg-gray-900 rounded-lg overflow-hidden shadow-lg transition-all duration-300 h-full flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)} data-id="1hjffex0l" data-path="components/MovieCard.js">

      {/* Movie poster with overlay */}
      <div className="relative overflow-hidden" style={{ height: "300px" }} data-id="hwzm8v9ou" data-path="components/MovieCard.js">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          data-name={`movie-poster-${movie.id}`} data-id="s78ecd09k" data-path="components/MovieCard.js" />

        
        {/* Hover overlay */}
        <div
          data-name={`movie-overlay-${movie.id}`}
          className={`absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent flex flex-col justify-end p-4 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'}`
          } data-id="l2b2nzq27" data-path="components/MovieCard.js">

          <a
            href={movie.trailer}
            target="_blank"
            rel="noopener noreferrer"
            data-name={`movie-trailer-button-${movie.id}`}
            className="bg-avengers-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105" data-id="z1n0panmw" data-path="components/MovieCard.js">

            <i className="fas fa-play" data-id="8v4eqhu3a" data-path="components/MovieCard.js"></i> Watch Trailer
          </a>
        </div>
        
        {/* Year badge */}
        <div
          data-name={`movie-year-${movie.id}`}
          className="absolute top-3 right-3 bg-avengers-blue text-white text-sm font-bold px-2 py-1 rounded" data-id="g9k2v9af2" data-path="components/MovieCard.js">

          {movie.year}
        </div>
      </div>
      
      {/* Movie info */}
      <div className="p-4 flex-grow flex flex-col" data-id="bf2qpdev5" data-path="components/MovieCard.js">
        <h3
          data-name={`movie-title-${movie.id}`}
          className="text-xl font-bold text-white mb-2" data-id="5c4w0efso" data-path="components/MovieCard.js">

          {movie.title}
        </h3>
        
        <div
          data-name={`movie-director-${movie.id}`}
          className="text-gray-400 text-sm mb-2" data-id="lqhn9o1e6" data-path="components/MovieCard.js">

          <span className="font-medium" data-id="otz35s5kz" data-path="components/MovieCard.js">Director:</span> {movie.director}
        </div>
        
        <p
          data-name={`movie-description-${movie.id}`}
          className="text-gray-300 text-sm mb-4 flex-grow" data-id="xl2xavlr8" data-path="components/MovieCard.js">

          {movie.description.length > 120 ?
          `${movie.description.substring(0, 120)}...` :
          movie.description}
        </p>
        
        {/* Rating */}
        <div
          data-name={`movie-rating-${movie.id}`}
          className="flex items-center mt-auto" data-id="wbla00u11" data-path="components/MovieCard.js">

          <div className="flex items-center" data-id="wstfessta" data-path="components/MovieCard.js">
            <i className="fas fa-star text-yellow-400 mr-1" data-id="rk6w9y7br" data-path="components/MovieCard.js"></i>
            <span className="text-white font-bold" data-id="l0t9szb3d" data-path="components/MovieCard.js">{movie.rating.toFixed(1)}</span>
          </div>
          <span className="text-gray-400 text-sm ml-2" data-id="m1lnzkwyh" data-path="components/MovieCard.js">/10</span>
        </div>
      </div>
      
      {/* Footer with action button */}
      <div
        data-name={`movie-footer-${movie.id}`}
        className="px-4 pb-4" data-id="3jaohi0s1" data-path="components/MovieCard.js">

        <button
          data-name={`movie-details-button-${movie.id}`}
          className="w-full py-2.5 bg-gradient-to-r from-avengers-blue to-avengers-red text-white rounded-md font-bold hover:shadow-lg hover:scale-[1.02] transform transition-all duration-300 flex items-center justify-center gap-2"
          onClick={() => onViewDetails(movie)} data-id="7abyef7up" data-path="components/MovieCard.js">

          <i className="fas fa-info-circle" data-id="2fvdovqg5" data-path="components/MovieCard.js"></i> View Details
        </button>
      </div>
    </div>);

}