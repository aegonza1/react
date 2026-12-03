import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

function Explore() {
  const [categories, setCategories] = useState([]);

  const [currentItems, setCurrentItems] = useState([]);
  const [currentPath, setCurrentPath] = useState([]);
  const [currentTitle, setCurrentTitle] = useState("");
  const [currentDescription, setCurrentDescription] = useState("");

  const [navigationStack, setNavigationStack] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadingItems, setLoadingItems] = useState(false);
  const [error, setError] = useState("");

  // Load the main astronomy categories
  useEffect(() => {
    async function loadAstronomyData() {
      try {
        setLoading(true);
        setError("");

        const snapshot = await getDocs(
          collection(db, "AstronomyCategories")
        );

        const categoryData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        setCategories(categoryData);
      } catch (err) {
        console.error("Error loading astronomy data:", err);
        setError("Unable to load astronomy information. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadAstronomyData();
  }, []);

  // Load items when a category is selected
  async function handleCategoryClick(category) {
    setLoadingItems(true);
    setError("");
    setSelectedItem(null);
    setNavigationStack([]);

    try {
      const path = [
        "AstronomyCategories",
        category.id,
        "items"
      ];

      const snapshot = await getDocs(
        collection(db, ...path)
      );

      setCurrentPath(path);
      setCurrentTitle(category.title || category.id);
      setCurrentDescription(category.description || "");

      setCurrentItems(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    } catch (err) {
      console.error("Error loading category:", err);
      setError("Unable to load category options.");
    } finally {
      setLoadingItems(false);
    }
  }

  // Load the Options subcollection for any selected item
  async function handleItemClick(item) {
    setLoadingItems(true);
    setError("");
    setSelectedItem(null);

    try {
      const childPath = [
        ...currentPath,
        item.id,
        "Options"
      ];

      const snapshot = await getDocs(
        collection(db, ...childPath)
      );

      if (!snapshot.empty) {
        // Save the current level so Back can restore it
        setNavigationStack((previous) => [
          ...previous,
          {
            path: currentPath,
            title: currentTitle,
            description: currentDescription,
            items: currentItems
          }
        ]);

        // Display the selected item's Options
        setCurrentPath(childPath);
        setCurrentTitle(item.title || item.name || item.id);
        setCurrentDescription(item.description || "");

        setCurrentItems(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
          }))
        );
      } else {
        // Display details if there are no more Options
        setSelectedItem(item);
      }
    } catch (err) {
      console.error("Error loading item options:", err);
      setError("Unable to load this astronomy option.");
    } finally {
      setLoadingItems(false);
    }
  }

  // Return to the previous level
  function goBack() {
    setSelectedItem(null);
    setError("");

    if (navigationStack.length > 0) {
      const previous = navigationStack[navigationStack.length - 1];

      setCurrentPath(previous.path);
      setCurrentTitle(previous.title);
      setCurrentDescription(previous.description);
      setCurrentItems(previous.items);

      setNavigationStack((stack) => stack.slice(0, -1));
    } else {
      // Return to the main categories
      setCurrentPath([]);
      setCurrentTitle("");
      setCurrentDescription("");
      setCurrentItems([]);
    }
  }

  return (
    <main>
      <section className="mainimage interactive-section" id="discover">

        <div className="space-title" id="space-title">
          <h2>EXPLORE THE UNIVERSE.</h2>
          <p>Select a category to begin exploring.</p>
        </div>

        {loading && <p>Loading astronomy information...</p>}

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        {/* Main categories */}
        {!loading && currentPath.length === 0 && (
          <div className="fact-grid">
            {categories.map((category) => (
              <button
                type="button"
                className="fact-card"
                key={category.id}
                onClick={() => handleCategoryClick(category)}
              >
                {category.image && (
                  <img
                    src={category.image}
                    alt={category.alt || category.title || category.id}
                  />
                )}

                <h3>{category.title || category.id}</h3>
                <p>{category.description}</p>
              </button>
            ))}
          </div>
        )}

        {/* Selected category and nested options */}
        {currentPath.length > 0 && (
          <>
            <h2>{currentTitle}</h2>

            {currentDescription && (
              <p className="current-description">
                {currentDescription}
              </p>
            )}

            

            {loadingItems && <p>Loading options...</p>}

            {!loadingItems && !error && currentItems.length === 0 && (
              <p>No options have been added here yet.</p>
            )}

            <div className="fact-grid">
              {!loadingItems && currentItems.map((item) => (
                <button
                  type="button"
                  className="fact-card"
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.alt || item.title || item.name || item.id}
                    />
                  )}

                  <h3>{item.title || item.name || item.id}</h3>
                  <p>{item.description}</p>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="back-button"
              onClick={goBack}
              disabled={loadingItems}
            >
              Back
            </button>
          </>

        )
        
        }

        

        {/* Display details when an item has no more Options */}
        {selectedItem && (
          <div id="details" aria-live="polite">
            <h2>
              {selectedItem.title || selectedItem.name || selectedItem.id}
            </h2>

            <p className="final-description">
              {selectedItem.description}
            </p>

            {selectedItem.image && (
              <img
                className="final-option-image"
                src={selectedItem.image}
                alt={
                  selectedItem.alt ||
                  selectedItem.title ||
                  selectedItem.name ||
                  selectedItem.id
                }
              />
            )}
          </div>
        )}

      </section>
    </main>
  );
}

export default Explore;
