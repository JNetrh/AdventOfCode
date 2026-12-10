import java.nio.file.Files;                                                                
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;  

public class FindCommon {
    String content;
    List<Unique> uniqueIds = new ArrayList<>();

    public FindCommon() throws Exception {
        this.content = Files.readString(Path.of("/Users/jakubnetrh/git/adventOfCode/adventOfCode_2026/day_1/src/data/data.txt"));
    }
    
    
    public int[] getData() throws Exception {
        HashMap<String, Integer> map = new HashMap<String, Integer>();

        for (String line : this.content.split("\n")) {
            boolean hasKey = map.containsKey(line);
            if (!hasKey) {
                map.put(line, 1);
            }
            else {
                int count = map.get(line);
                map.put(line, count + 1);
            }
        }

        for (String key : map.keySet()) {
            int count = map.get(key);
            uniqueIds.add(new Unique(key, count));
        }

        uniqueIds.sort((a, b) -> b.getCount() - a.getCount());

        int mostCommon = Integer.parseInt(uniqueIds.get(0).getId()) * Integer.parseInt(uniqueIds.get(1).getId()) * Integer.parseInt(uniqueIds.get(2).getId());
        int leastCommon = Integer.parseInt(uniqueIds.get(uniqueIds.size() - 1).getId()) * Integer.parseInt(uniqueIds.get(uniqueIds.size() - 2).getId()) * Integer.parseInt(uniqueIds.get(uniqueIds.size() - 3).getId());

        return new int[] { mostCommon, leastCommon };
    }



}
