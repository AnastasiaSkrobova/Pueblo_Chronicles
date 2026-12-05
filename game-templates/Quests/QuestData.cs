using UnityEngine;

namespace Pueblo.Quests
{
    /// <summary>
    /// Stores the authored data for a quest.
    /// </summary>
    public class QuestData : ScriptableObject
    {
        // TODO: Confirm the quest data fields against the approved design.

        /// <summary>
        /// Gets the quest identifier.
        /// </summary>
        public string id;

        /// <summary>
        /// Gets the quest title.
        /// </summary>
        public string title;

        /// <summary>
        /// Gets the region identifier.
        /// </summary>
        public string region;

        /// <summary>
        /// Gets the quest steps.
        /// </summary>
        public string[] steps;

        /// <summary>
        /// Gets the quest rewards.
        /// </summary>
        public string[] rewards;
    }
}
