import { useState, useEffect } from "react"
import toast from "react-hot-toast"
import api from "../../services/api"
import { useNavigate } from "react-router-dom"
import { Brain, MapPin, Briefcase,Search,ChevronDown,X ,LogOut} from "lucide-react"

const PsychologistList = () => {

  const [psychologists, setPsychologists] = useState([]);
  const [filtered, setFiltered] = useState([]);          
  const [loading, setLoading] = useState(true);


  const [searchName, setSearchName] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const [searchSpecialization, setSearchSpecialization] = useState("");

  const navigate = useNavigate();
  
const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    navigate("/");
};

  const fetchPsychologists = async () => {
    try {

      const response = await api.get("/psychologist");
      setPsychologists(response.data.data);

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load Psychologists"
      )
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPsychologists()
  }, []);

  useEffect(() => {
    let results = psychologists;

    if (searchName.trim()) {
      results = results.filter((p) =>
        p.name.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    if (searchCity) {
      results = results.filter((p) =>
        p.city?.toLowerCase() === searchCity.toLowerCase()
      );
    }

    if (searchSpecialization) {
      results = results.filter((p) =>
        p.specialization?.toLowerCase() === searchSpecialization.toLowerCase()
      );
    }

    setFiltered(results);

  }, [searchName, searchCity, searchSpecialization, psychologists]);

  //  Clear filters
  const handleClearFilters = () => {
    setSearchName("");
    setSearchCity("");
    setSearchSpecialization("");
  };

  const isFiltered = searchName || searchCity || searchSpecialization;

  //  Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );

  }



  return (
    <div className="min-h-screen bg-slate-50 p-6">

        {/* ✅ Header with Logout */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-slate-800">
                    Find Your Psychologist
                </h1>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition font-semibold"
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </div>

      {/* ✅ Search Bar */}
      <div className="bg-white rounded-2xl shadow p-5 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Search by Name */}
          <div className="relative">
            <Search size={18} className="absolute left-4 top-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by doctor name..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>

          {/* Search by City */}
          <div className="relative">
            <MapPin size={18} className="absolute left-4 top-3.5 text-gray-400 z-10" />
            <select
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none appearance-none bg-white"
            >
              <option value="">All Cities</option>
              <optgroup label="Gujarat">
                <option value="Ahmedabad">Ahmedabad</option>

                <option value="Anand">Anand</option>
              </optgroup>

            </select>
            <ChevronDown size={18} className="absolute right-4 top-3.5 text-gray-400 pointer-events-none" />
          </div>

          {/* Search by Specialization */}
          <div className="relative">
            <Brain size={18} className="absolute left-4 top-3.5 text-gray-400 z-10" />
            <select
              value={searchSpecialization}
              onChange={(e) => setSearchSpecialization(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none appearance-none bg-white"
            >
              <option value="">All Specializations</option>
              <optgroup label="Mood & Emotional Health">
                <option value="Depression & Mood Disorders">Depression & Mood Disorders</option>
                <option value="Anxiety & Panic Disorders">Anxiety & Panic Disorders</option>
                <option value="Bipolar Disorder">Bipolar Disorder</option>
                <option value="Grief & Loss Counseling">Grief & Loss Counseling</option>
              </optgroup>
              <optgroup label="Trauma & PTSD">
                <option value="Post Traumatic Stress Disorder">PTSD</option>
                <option value="Childhood Trauma">Childhood Trauma</option>
                <option value="Abuse & Violence Recovery">Abuse & Violence Recovery</option>
              </optgroup>
              <optgroup label="Relationships & Family">
                <option value="Marriage & Couples Therapy">Marriage & Couples Therapy</option>
                <option value="Family Therapy">Family Therapy</option>
                <option value="Parenting & Child Behavior">Parenting & Child Behavior</option>
              </optgroup>
              <optgroup label="Child & Adolescent">
                <option value="Child Psychology">Child Psychology</option>
                <option value="ADHD & Learning Disabilities">ADHD & Learning Disabilities</option>
                <option value="Autism Spectrum Disorder">Autism Spectrum Disorder</option>
              </optgroup>
              <optgroup label="Behavioral & Addiction">
                <option value="Addiction & Substance Abuse">Addiction & Substance Abuse</option>
                <option value="Obsessive Compulsive Disorder">OCD</option>
                <option value="Anger Management">Anger Management</option>
              </optgroup>
              <optgroup label="Stress & Wellness">
                <option value="Stress Management">Stress Management</option>
                <option value="Mindfulness & Meditation Therapy">Mindfulness & Meditation</option>
                <option value="Burnout & Work Life Balance">Burnout & Work Life Balance</option>
              </optgroup>
              <optgroup label="Career & Performance">
                <option value="Career Counseling">Career Counseling</option>
                <option value="Student & Academic Counseling">Academic Counseling</option>
              </optgroup>
              <optgroup label="Neurological & Clinical">
                <option value="Neuropsychology">Neuropsychology</option>
                <option value="Personality Disorders">Personality Disorders</option>
                <option value="Forensic Psychology">Forensic Psychology</option>
              </optgroup>
            </select>
            <ChevronDown size={18} className="absolute right-4 top-3.5 text-gray-400 pointer-events-none" />
          </div>

        </div>

        {/* Results count + Clear button */}
        {isFiltered && (
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-sky-600">{filtered.length}</span>
              {" "}of{" "}
              <span className="font-semibold">{psychologists.length}</span>
              {" "}psychologists
            </p>
            <button
              onClick={handleClearFilters}
              className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 font-medium"
            >
              <X size={16} />
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* ── Cards — same as your original ── */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* ✅ Empty state */}
        {filtered.length === 0 ? (
          <div className="col-span-3 text-center py-16">
            <Brain size={60} className="mx-auto text-gray-300 mb-4" />
            <p className="text-xl text-gray-500">No psychologists found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your search filters</p>
            <button
              onClick={handleClearFilters}
              className="mt-4 text-sky-600 font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          // ✅ filtered.map instead of psychologists.map
          filtered.map((psychologist) => (
            <div
              key={psychologist._id}
              className="bg-white rounded-2xl shadow p-6"
            >
              <Brain size={45} className="text-sky-600 mb-4" />

              <h2 className="text-xl font-bold">
                {psychologist.name}
              </h2>

              <p className="flex items-center gap-2 mt-2 text-gray-600">
                <MapPin size={16} />
                {psychologist.city}
              </p>

              <p className="mt-2">
                {psychologist.specialization}
              </p>

              <p className="flex items-center gap-2 mt-2">
                <Briefcase size={16} />
                {psychologist.experience} Years
              </p>

              <button
                onClick={() => navigate(`/psychologist/${psychologist._id}`)}
                className="mt-5 w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-sky-700"
              >
                View Profile
              </button>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default PsychologistList