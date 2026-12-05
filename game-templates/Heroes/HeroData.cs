using UnityEngine;

namespace Pueblo.Heroes
{
    /// <summary>
    /// Stores the authored data for a hero.
    /// </summary>
    public class HeroData : ScriptableObject
    {
        /// <summary>
        /// Gets the hero identifier.
        /// </summary>
        public string id;

        /// <summary>
        /// Gets the hero name.
        /// </summary>
        public string displayName;

        /// <summary>
        /// TODO: Define the starting skills when their details are approved.
        /// </summary>
        public string[] startingSkills;
    }
}
