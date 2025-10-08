import { AutoComplete } from "antd";
import { useEffect, useRef } from "react";
import { addSearchedPlace, fetchPlaces } from "../store/searchSlice";
import { useSelector, useDispatch } from "react-redux";
import { Loader } from "@googlemaps/js-api-loader";
import "../styles/Header.css";
import debounce from "lodash.debounce";

// this should be in .env
const apiKey = "AIzaSyADpLKJMZOZxlxby6kxe2hKIoX8692981c";
const loader = new Loader({
  apiKey,
  version: "weekly",
  libraries: ["places"],
});
const kualaLumpurLatLng = { lat: 3.1319, lng: 101.6841 };
const malaysiaLatLng = { lat: 4.105, lng: 101.9758 };

const PlaceAutocomplete = () => {
  const mapInstance = useRef(null);
  const markerInstance = useRef(null);
  const serviceInstance = useRef(null);
  // error and loading state UIs can be implemented
  const { results, searchedPlaces, loading, error } = useSelector(
    (state) => state.search
  );
  const dispatch = useDispatch();

  const options = results.length > 0 ? results : searchedPlaces;

  const onSelect = (data, option) => {
    mapInstance.current.setCenter(option.item.geometry.location);
    mapInstance.current.setZoom(13);
    markerInstance.current.setPosition(option.item.geometry.location);
    dispatch(addSearchedPlace(option));
  };

  // debounced search to reduce HTTP requests
  const onSearch = debounce((data) => {
    if (!data) {
      return;
    }

    dispatch(
      fetchPlaces({
        query: data,
        serviceInstance: serviceInstance.current,
        location: malaysiaLatLng,
      })
    );
  }, 300);

  useEffect(() => {
    const initGoogleMap = async () => {
      const { Map } = await google.maps.importLibrary("maps");
      if (mapInstance.current) return;

      mapInstance.current = new Map(document.getElementById("map"), {
        center: kualaLumpurLatLng,
        zoom: 13,
      });
      markerInstance.current = new google.maps.Marker({
        draggable: true,
        animation: google.maps.Animation.DROP,
        position: kualaLumpurLatLng,
        map: mapInstance.current,
      });
      serviceInstance.current = new google.maps.places.PlacesService(
        mapInstance.current
      );
    };

    loader.load().then(async () => {
      initGoogleMap();
    });
  }, []);

  return (
    <AutoComplete
      options={options}
      style={{
        width: 400,
      }}
      onSelect={onSelect}
      onSearch={onSearch}
      placeholder="Search for places"
    />
  );
};

export default PlaceAutocomplete;
