package com.example.counter;

import android.content.SharedPreferences;
import android.os.Bundle;
import android.view.View;
import android.view.animation.AccelerateDecelerateInterpolator;
import android.widget.Button;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

/**
 * 累计计数页面：点击按钮让计数 +1，可撤销、可清零，计数会自动保存。
 */
public class MainActivity extends AppCompatActivity {

    private static final String PREFS_NAME = "counter_prefs";
    private static final String KEY_COUNT = "count";

    private TextView countText;
    private TextView hintText;
    private Button addButton;
    private Button minusButton;
    private Button resetButton;

    private int count = 0;
    private SharedPreferences prefs;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        count = prefs.getInt(KEY_COUNT, 0);

        countText = findViewById(R.id.count_text);
        hintText = findViewById(R.id.hint_text);
        addButton = findViewById(R.id.add_button);
        minusButton = findViewById(R.id.minus_button);
        resetButton = findViewById(R.id.reset_button);

        addButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                count++;
                refreshCount(true);
            }
        });

        minusButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (count == 0) {
                    Toast.makeText(MainActivity.this, R.string.cannot_go_below_zero, Toast.LENGTH_SHORT).show();
                    return;
                }
                count--;
                refreshCount(true);
            }
        });

        resetButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (count == 0) {
                    return;
                }
                count = 0;
                refreshCount(true);
                Toast.makeText(MainActivity.this, R.string.reset_done, Toast.LENGTH_SHORT).show();
            }
        });

        refreshCount(false);
    }

    /**
     * 刷新界面上的计数显示，并同步保存到本地。
     *
     * @param animate 是否播放数字变化的缩放动画
     */
    private void refreshCount(boolean animate) {
        countText.setText(String.valueOf(count));

        if (count == 0) {
            hintText.setText(R.string.hint_zero);
        } else {
            hintText.setText(getString(R.string.hint_counted, count));
        }

        if (animate) {
            countText.setScaleX(0.8f);
            countText.setScaleY(0.8f);
            countText.animate()
                    .scaleX(1f)
                    .scaleY(1f)
                    .setDuration(120)
                    .setInterpolator(new AccelerateDecelerateInterpolator())
                    .start();
        }

        prefs.edit().putInt(KEY_COUNT, count).apply();
    }
}
